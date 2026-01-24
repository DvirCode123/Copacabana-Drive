const database = require('../services/files.js')
const permissionsDatabase = require('../services/permissions.js')
const errors = require('../utils/errors.js');
const canAct = require ('./permissionsPublic')
const soc = require('../utils/socketCom.js')
const valid = require ('../validations/files.js')
const permsAdmit = require('./permissionsAdmin.js');
const { permission } = require('process');

// Configuration for connecting to the C++ server
const STORAGE_HOST = process.env.STORAGE_HOST || 'localhost';
const STORAGE_PORT = process.env.STORAGE_PORT || 3000;

/**
 * Creates a new file or folder.
 * Handles metadata saving and content transfer to C++ server.
 * @param {String} fileName - the name of the file
 * @param {String} data - the data 
 * @param {String} type - the type
 * @param {String} host_id - id of the owner of the file
 * @param {String} p
 * arentId - id of the parent folder
 * @returns {Promise<Object>} Error code or new file ID
 */
async function addFile(fileName, data, type, mimType, host_id, parentId){

    const answer = await valid.addFile(fileName, data, type, mimType, host_id, parentId)
    if (answer.status !== errors.OK) return answer
    let newId

    if(type == "file") {

        if (data === undefined) return errors.MISSING_VARS
        newId = await database.addFile(fileName, type, mimType, host_id, parentId);
        let x = await addTextFile(String(newId), data); 
        if(x == "500 Internal Server Error") return {status : errors.SERVER_ERROR}

    } else newId = await database.addFolder(fileName, type, host_id, parentId);

    // Grant the creator OWNER permissions
    await permissionsDatabase.addPermission(newId, host_id, "OWNER")
    let parent = await database.getFileById(parentId)
    if (parent && parent.hostId !== host_id) await permissionsDatabase.addPermission(newId, parent.hostId, "EDITOR")

    // Update the 'lastUpdated' timestamp for parent folders recursively
    await updateTime(parentId)

    return { status: errors.OK, id: newId };
}

/**
 * Recursively updates the 'lastUpdated' time for a file and its parent.
 * @param {String} fileId 
 */
async function updateTime(fileId) {
    if (!fileId || fileId === "0") return

    let file = await database.getFileById(fileId)
    if (!file) return
    await database.updateTime(fileId)
    await updateTime(file.parentId)
}


/**
 * Sends the file content to the C++ server via TCP socket.
 * @param {String} id - The ID of the file
 * @param {String} data - The content
 * @returns {Promise<String>} Server response
 */
async function addTextFile(id, data)  {
    let response = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "POST " + id + " " + data)
    return response
}

/**
 * Retrieves all files for a specific user.
 * Fetches content for files from C++ server in parallel.
 * @param {String} userId 
 * @returns {Promise<Array|Number>} List of files or error code
 */ 
async function getUserFile(userTrag) {
    const answer = await valid.getUserFile(userTrag)
    if (answer !== errors.OK) return answer
    
    const userPerms = await permissionsDatabase.getUserPermission(userTrag)
    const filesPromises = userPerms.map(perm => database.getFileById(perm.fileId));
    const allFiles = await Promise.all(filesPromises);

    const accessibleFiles = allFiles.filter(f => 
        f !== undefined && 
        !f.isTrashed && 
        !f.unseen.includes(userTrag)
    );

    let lst = []
    for (const element of accessibleFiles) {
        await addToList(lst, element.id, userTrag);
    }

    return lst
}   

async function addToList(list, fileId, userId){

    let file = await database.getFileById(fileId)
    if(file !== undefined && !file.isTrashed && !file.unseen.includes(userId)){
       if (!(list.some(item => item.id.toString() === fileId.toString()))) 
        list.push(file)
    }

    if(file.type === "file") return

    let filesToUpdate = await database.getFilesInLocation(fileId)
    for (const element of filesToUpdate) {
        await addToList(list, element.id, userId);
    };

}

/**
 * Retrieves a single file's data.
 * @param {String} id 
 * @param {String} userId
 * @returns {Promise<Object|Number>} File object or error code
 */
async function getFile(id, userId) {
    
    const answer = await valid.getFile(id, userId)
    if (answer !== errors.OK) return answer

    let fileMeta = await database.getFileById(id);
    if (fileMeta.type === 'folder') {
        return fileMeta;
    }

    // Fetch content from C++ server
    let data = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "GET " + id)
    if(data == errors.SERVER_ERROR) return errors.SERVER_ERROR

    return {...fileMeta, ...{content : data.slice(8)}}
}

/**
 * Deletes a file or folder (and its content) recursively.
 * @param {String} userId 
 * @param {String} id 
 * @returns {Promise<Number>} Error code
 */
async function deleteFile(userId, id) {

    const answer = await valid.deleteFile(userId, id)
    if (answer !== errors.OK) return answer

    let file = await database.getTrashedFileById(id)
    let owner = await permissionsDatabase.getOwner(id)

    await updateTime(file.parentId)

    if (owner === userId && file.isTrashed){
        if (await deletePerm(file, userId) !== errors.OK) return errors.SERVER_ERROR
    } else if (owner === userId && !file.isTrashed){
        await trash(id, userId)
    }else {await database.addToUnseen(id, userId)}

    return errors.OK
}

async function trash(id, userId){

    if (await database.isTrashed(id)) return;
    if (!(await canAct.hasPermission("DELETE_FILE", id, userId))) return;

    await database.trashFile(id)
    if((await database.getTrashedFileById(id)).type === "file") return;

    else {
        let filesToUpdate = await database.getFilesInLocation(id)
        for (const element of filesToUpdate) {
            await trash(element.id, userId);
        }
    }
}

async function deletePerm(file, userId) {

    if (!(await canAct.hasPermission("DELETE_FILE", file.id, userId))) return;
    let x = ""
    if (file.type == "file")
        x = await deleteTextFile(file.id) 
    else 
        x = await deleteFolder(file.id, userId)

    if(x != errors.OK) 
        return errors.SERVER_ERROR

   await database.deleteFileById(file.id)

    return errors.OK
}

/**
 * Deletes all files within a folder recursively.
 * @param {String} id 
 * @returns {Promise<Number>} Error code
 */
async function deleteFolder(id, userId) {

    let filesToUpdate = await database.getFilesInLocation(id)

    for (const element of filesToUpdate) {
        let x = await deletePerm(element, userId)
        if (x === errors.SERVER_ERROR) return errors.SERVER_ERROR
        
    }
    return errors.OK
}

/**
 * Sends delete command to C++ server.
 * @param {String} id 
 * @returns {Promise<Number>} Error code
 */
async function deleteTextFile(id) {
    const result = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "DELETE " + id)

    if (result == '500 Internal Server Error') 
        return errors.SERVER_ERROR

    return errors.OK
}

/**
 * Searches for files containing specific content via C++ server.
 * GLOBAL SEARCH: Does not depend on current folder location.
 * @param {String} userId 
 * @param {String} content 
 * @returns {Promise<Array|Number>} List of files or error code
 */
async function searchFile(userId, content) {

    const answerr = await valid.searchFile(userId, content)
    if (answerr !== errors.OK) return answerr

    // Retrieve list of IDs matching content from C++ server
    const result = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "SEARCH " + content);
    if(result === "500 Internal Server Error") return errors.SERVER_ERROR

    let currAnswer = (await database.getFilesWithName(content))
    let answer = []
    for(const file of currAnswer) {
        if (file && await canAct.hasPermission("GET_FILE", file.id, userId) && !file.unseen.includes(userId)){
            answer.push(file)
        }
    }
    if(result.trim() === "200 OK\n\n") return answer
    // Parse the result (The format is: "200 OK\n\nID1 ID2 ID3")

    const ids = result.split("\n\n")[1].trim().split(/\s+/)
    for( let i = 0; i < ids.length; i++){
        const fileId = ids[i];
        const file = await database.getFileById(fileId);
        if (file && await canAct.hasPermission("GET_FILE", fileId, userId) && !answer.some(item => item.id === file.id) && file.mimType === "txt") {
            const fileContent =  (await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "GET " + ids[i]));
            if (fileContent == '500 Internal Server Error'){return errors.SERVER_ERROR}
            if(fileContent.length > 8 && fileContent.slice(8).includes(content))
                answer.push(file);
        }

    }; 
    
    return answer.filter(file => file != undefined)
}

/**
 * Renames a file.
 * @param {String} id 
 * @param {String} userId 
 * @param {String} fileName 
 */
async function changeName(id,userId,  fileName){
   
    const answer = await valid.changeName(id,userId, fileName)
    if (answer !== errors.OK) return answer

    await database.changeFileName(id, fileName)
    await updateTime(id)
    return errors.OK
}

/**
 * Updates the content of a file.
 * @param {String} id 
 * @param {String} userId 
 * @param {String} content 
 * @returns {Promise<Number>} Error code
 */
async function changeContent(id,userId,  content){

    const answer = await valid.changeContent(id,userId, content)
    if (answer !== errors.OK) return answer

    // Update content on C++ server
    let x = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "DELETE " + id)
    if (x == "500 Internal Server Error") return errors.SERVER_ERROR

    x = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "POST " + id + " " + content)
    if (x == "500 Internal Server Error") return errors.SERVER_ERROR

    await updateTime(id)
    return errors.OK
}

async function getStarred(userTrag) {

    const answer = await valid.getUserFile(userTrag)
    if (answer !== errors.OK) return answer
    
    const userPerms = await getUserFile(userTrag)
    return userPerms.filter(f => f.starred.includes(userTrag))
}


async function star(userId, fileId) {

    const answer = await valid.star(userId, fileId)
    if (answer !== errors.OK) return answer

    await database.star(fileId, userId)
    return errors.OK
}


async function unstar(userId, fileId) {
    const answer = await valid.unstar(userId, fileId)
    if (answer !== errors.OK) return answer

    await database.unstar(fileId, userId)
    return errors.OK
}

async function restore(userId, fileId) {

    const answer = await valid.restore(userId, fileId)
    if (answer !== errors.OK) return answer

    let restFile = await database.getTrashedFileById(fileId)
    let parent = await database.getTrashedFileById(restFile.parentId)
    if (restFile.parentId !== "0" && parent && (await database.isTrashed(parent.id))) await database.moveFileToRoot(fileId)

    await database.untrash(fileId)
    await restoreKids(userId, fileId)

    return errors.OK
}

async function restoreKids(userId, fileId) {

    let file = await database.getTrashedFileById(fileId)

    if(file.type === "file") return errors.OK

    let filesToUpdate = await database.getTrashedFilesInLocation(fileId)
    for (const element of filesToUpdate) {
        if (await canAct.hasPermission("DELETE_FILE", element.id, userId))
        {
            await database.untrash(element.id)
            await restoreKids(userId, element.id)
        }
    }

}

async function getTrashed(userTarg) {

    const answer = await valid.getUserFile(userTarg)
    if (answer !== errors.OK) return answer

    const ownerShip = await permissionsDatabase.getOwnerShip(userTarg)
    const accessibleFiles = ownerShip.map(async perm => (await database.getTrashedFileById(perm.fileId)))
    let all = await Promise.all(accessibleFiles);
    let result = []

    for (const f of all){
        if(f !== undefined && f.isTrashed && f.hostId === userTarg && (f.parentId === "0" || (await database.getFileById(f.parentId))?.isTrashed === false)){
            result.push(f)
        }
    }
    return result
}

async function move(userId, fileId, newLoc) {

    const answer = await valid.move(fileId, userId, newLoc)
    if(answer !== errors.OK) return answer

    await database.moveFile(fileId, newLoc)
    let usersToUpdate = await permissionsDatabase.getFilePermission(fileId)

    let parent = await database.getFileById(newLoc)
    if (parent && parent.hostId !== userId) await permissionsDatabase.addPermission(fileId, parent.hostId, "EDITOR")

    for (const element of usersToUpdate){
        let directPerm = await permissionsDatabase.getPermission(fileId, element.id)
        let inherited =  await canAct.getInheritedPer(fileId, element.id)

        if (directPerm && inherited && (canAct.isBigger(inherited, directPerm) || directPerm === inherited)) {
            await permissionsDatabase.deletePermission(fileId, element.id)
            await permsAdmit.updateFolder(fileId, element.id, inherited)
        }
    };
    return errors.OK

}

// Export function
module.exports = {
    addFile,
    searchFile,
    getUserFile,
    getFile,
    changeName,
    deleteFile,
    changeContent,
    getStarred,
    star,
    unstar,
    restore,
    getTrashed,
    move
}