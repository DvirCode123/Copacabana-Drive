const database = require('./database/fileDataBase.js')
const permissionsDatabase = require('./database/permissionsDataBase.js')
const userModel = require('./database/userDataBase.js')
const errors = require('../utils/errors.js');
const canAct = require ('./permissionsPublic')
const soc = require('../utils/socketCom.js')
const crypto = require('crypto');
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

    const answer = valid.addFile(fileName, data, type, mimType, host_id, parentId)
    if (answer.status !== errors.OK) return answer

    const newId = crypto.randomUUID();

    if(type == "file") {

        if (data === undefined) return errors.MISSING_VARS
        let x = await addTextFile(newId, data); 
        if(x == "500 Internal Server Error") return {status : errors.SERVER_ERROR}
        database.addFile(newId, fileName, type, mimType, host_id, parentId);

    } else database.addFolder(newId, fileName, type, host_id, parentId);

    // Grant the creator OWNER permissions
    permissionsDatabase.addPermission(newId, host_id, "OWNER")
    let parent = database.getFileById(parentId)
    if (parent && parent.hostId !== host_id) permissionsDatabase.addPermission(newId, parent.hostId, "EDITOR")

    // Update the 'lastUpdated' timestamp for parent folders recursively
    updateTime(parentId)

    return { status: errors.OK, id: newId };
}

/**
 * Recursively updates the 'lastUpdated' time for a file and its parent.
 * @param {String} fileId 
 */
function updateTime(fileId) {
    if (!fileId || fileId === "0") return

    let file = database.getFileById(fileId)
    if (!file) return
    database.updateTime(fileId)
    updateTime(file.parentId)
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
function getUserFile(userTrag) {
    const answer = valid.getUserFile(userTrag)
    if (answer !== errors.OK) return answer
    
    const userPerms = permissionsDatabase.getUserPermission(userTrag)
    const accessibleFiles = userPerms.map(perm => database.getFileById(perm.fileId)).filter(f => f !== undefined && !f.isTrashed && !f.unseen.includes(userTrag))

    let lst = []
    accessibleFiles.forEach(element => {
        addToList(lst, element.id, userTrag)
    });

    return lst
}   

function addToList(list, fileId, userId){

    let file = database.getFileById(fileId)
    if(file !== undefined && !file.isTrashed && !file.unseen.includes(userId) && !list.includes(file))
        list.push(file)

    if(file.type === "file") return

    let filesToUpdate = database.getFilesInLocation(fileId)
    filesToUpdate.forEach(element => {
        addToList(list, element.id, userId)
    });

}

/**
 * Retrieves a single file's data.
 * @param {String} id 
 * @param {String} userId
 * @returns {Promise<Object|Number>} File object or error code
 */
async function getFile(id, userId) {
    
    const answer = valid.getFile(id, userId)
    if (answer !== errors.OK) return answer

    let fileMeta = database.getFileById(id);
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

    const answer = valid.deleteFile(userId, id)
    if (answer !== errors.OK) return answer

    let file = database.getTrashedFileById(id)
    let owner = permissionsDatabase.getOwner(id)

    updateTime(file.parentId)

    if (owner === userId && file.isTrashed){
        if (await deletePerm(file, userId) !== errors.OK) return errors.SERVER_ERROR
    } else if (owner === userId && !file.isTrashed){
        trash(id, userId)
    }else {database.addToUnseen(id, userId)}

    return errors.OK
}

function trash(id, userId){

    if (database.isTrashed(id)) return;
    if (!canAct.hasPermission("DELETE_FILE", id, userId)) return;

    database.trashFile(id)
    if(database.getTrashedFileById(id).type === "file") return;

    else {
        let filesToUpdate = database.getFilesInLocation(id)
        filesToUpdate .forEach(element => {
                trash(element.id, userId)
        });
    }
}

async function deletePerm(file, userId) {

    if (!canAct.hasPermission("DELETE_FILE", file.id, userId)) return;
    let x = ""
    if (file.type == "file")
        x = await deleteTextFile(file.id) 
    else 
        x = await deleteFolder(file.id, userId)

    if(x != errors.OK) 
        return errors.SERVER_ERROR

    database.deleteFileById(file.id)

    return errors.OK
}

/**
 * Deletes all files within a folder recursively.
 * @param {String} id 
 * @returns {Promise<Number>} Error code
 */
async function deleteFolder(id, userId) {

    let filesToUpdate = database.getFilesInLocation(id)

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

    const answerr = valid.searchFile(userId, content)
    if (answerr !== errors.OK) return answerr

    // Retrieve list of IDs matching content from C++ server
    const result = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "SEARCH " + content);
    if(result === "500 Internal Server Error") return errors.SERVER_ERROR

    let answer = database.getFilesWithName(content).filter(file => file && canAct.hasPermission("GET_FILE", file.id, userId) && !file.unseen.includes(userId))
    if(result.trim() === "200 OK\n\n") return answer
    // Parse the result (The format is: "200 OK\n\nID1 ID2 ID3")

    const ids = result.split("\n\n")[1].trim().split(/\s+/)
    for( let i = 0; i < ids.length; i++){
        const fileId = ids[i];
        const file = database.getFileById(fileId);
        if (file && canAct.hasPermission("GET_FILE", fileId, userId) && !answer.some(item => item.id === file.id) && file.mimType === "txt") {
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
 * @returns {Number} Error code
 */
function changeName(id,userId,  fileName){
   
    const answer = valid.changeName(id,userId, fileName)
    if (answer !== errors.OK) return answer

    database.changeFileName(id, fileName)
    updateTime(id)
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

    const answer = valid.changeContent(id,userId, content)
    if (answer !== errors.OK) return answer

    // Update content on C++ server
    let x = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "DELETE " + id)
    if (x == "500 Internal Server Error") return errors.SERVER_ERROR

    x = await soc.connectToServer(STORAGE_HOST, STORAGE_PORT, "POST " + id + " " + content)
    if (x == "500 Internal Server Error") return errors.SERVER_ERROR

    updateTime(id)
    return errors.OK
}

function getStarred(userTrag) {

    const answer = valid.getUserFile(userTrag)
    if (answer !== errors.OK) return answer
    
    const userPerms = getUserFile(userTrag)
    return userPerms.filter(f => f.starred.includes(userTrag))

}


function star(userId, fileId) {

    const answer = valid.star(userId, fileId)
    if (answer !== errors.OK) return answer

    database.star(fileId, userId)
    return errors.OK
}


function unstar(userId, fileId) {
    const answer = valid.unstar(userId, fileId)
    if (answer !== errors.OK) return answer

    database.unstar(fileId, userId)
    return errors.OK
}

function restore(userId, fileId) {

    const answer = valid.restore(userId, fileId)
    if (answer !== errors.OK) return answer

    let restFile = database.getTrashedFileById(fileId)
    let parent = database.getTrashedFileById(restFile.parentId)
    if (restFile.parentId !== "0" && database.isTrashed(parent.id)) database.moveFileToRoot(fileId)

    database.untrash(fileId)
    restoreKids(userId, fileId)

    return errors.OK
}

function restoreKids(userId, fileId) {

    let file = database.getTrashedFileById(fileId)

    if(file.type === "file") return errors.OK

    let filesToUpdate = database.getTrashedFilesInLocation(fileId)
    for (const element of filesToUpdate) {
        if (canAct.hasPermission("DELETE_FILE", element.id, userId))
        {
            database.untrash(element.id)
            restoreKids(userId, element.id)
        }
    }

}

function getTrashed(userTarg) {

    const answer = valid.getUserFile(userTarg)
    if (answer !== errors.OK) return answer

    const ownerShip = permissionsDatabase.getOwnerShip(userTarg)
    const accessibleFiles = ownerShip.map(perm => database.getTrashedFileById(perm.fileId)).filter(f => 
        f !== undefined && f.isTrashed && f.hostId === userTarg && (f.parentId === "0" || database.getFileById(f.parentId)?.isTrashed === false))
    return accessibleFiles
}

function move(userId, fileId, newLoc) {

    const answer = valid.move(fileId, userId, newLoc)
    if(answer !== errors.OK) return answer

    database.moveFile(fileId, newLoc)
    let usersToUpdate = permissionsDatabase.getFilePermission(fileId)

    let parent = database.getFileById(newLoc)
    if (parent && parent.hostId !== userId) permissionsDatabase.addPermission(fileId, parent.hostId, "EDITOR")

    usersToUpdate.forEach(element => {
        let directPerm = permissionsDatabase.getPermission(fileId, element.id)
        let inherited = canAct.getInheritedPer(fileId, element.id)

        if (directPerm && inherited && (canAct.isBigger(inherited, directPerm) || directPerm === inherited)) {
            permissionsDatabase.deletePermission(fileId, element.id)
            permsAdmit.updateFolder(fileId, element.id, inherited)
    }
    });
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