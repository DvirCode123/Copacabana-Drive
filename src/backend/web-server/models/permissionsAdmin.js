const permissionsDatabase = require('../services/permissions.js')
const FileDataBase = require('../services/files.js')
const errors = require('../utils/errors.js')
const permissions = require('./permissionsPublic')
const valid = require('../validations/permissions.js')


async function addPermission(fileId, requesterId, targetUserId, newRole) {

    // Validate existence of file and target user
    const validation =  await valid.addPermission(fileId, requesterId, targetUserId, newRole);

    if (validation != errors.OK){
        if (validation === errors.PERMISSION_ALREADY_EXSITS && await unremoveItem(targetUserId, fileId)) {
            return errors.OK
        } else return validation
    };

    
    // Perform the action
    await permissionsDatabase.addPermission(fileId, targetUserId, newRole);

    // change setting for every subfile that has a lower (or equal) permission 
    await updateFolder(fileId, targetUserId, newRole);
    return errors.OK;
    
}


async function unremoveItem(userId, id) {

    let file = await FileDataBase.getFileById(id)
    let perm = await permissions.getPermission(id, userId)

    if (file && perm && file.unseen.find( x => x===userId) !== undefined){
        await FileDataBase.removeFromUnseen(id, userId)
        return true
    } return false

}

async function editPermission(fileId, requesterId, targetUserId, newRole) {

    let validation =  await valid.editPermission(fileId, requesterId, targetUserId, newRole)
    if (validation != errors.OK) return validation


    if(newRole === "OWNER") validation = await handleOwner(fileId, requesterId, targetUserId);
    if(validation != errors.OK) return validation

    //if there's a direct (not inherited) permission already, change it.
    if (await permissionsDatabase.getPermission(fileId, targetUserId) !== undefined)
        await permissionsDatabase.changePermissions(fileId, targetUserId, newRole)
    //else, create a new permission in the database
    else await permissionsDatabase.addPermission(fileId, targetUserId, newRole)

    await updateFolder(fileId, targetUserId, newRole)
    return errors.OK
}


async function handleOwner(fileId, requesterId, targetId){

    if (!(await permissions.hasPermission("TRANSFER_OWNER", fileId, requesterId))) return errors.NO_PERMISSION;
    let ans = await valid.editPermission(fileId,  'drive' , requesterId, "EDITOR")
    if(ans != errors.OK) return ans

    console.log("bye")

    let owner = (await FileDataBase.getFileById(fileId)).hostId;
    await permissionsDatabase.addPermission(fileId, owner, "EDITOR")

    await recursiveUpdateOnwer(fileId, targetId)

    return errors.OK

}

async function recursiveUpdateOnwer(fileId, targetId) {

    if(!fileId || (await FileDataBase.getFileById(fileId)) === undefined) return
    await FileDataBase.editHostId(fileId, targetId)
    await permissionsDatabase.editOwner(fileId, targetId)


    let file = await FileDataBase.getFileById(fileId)   
    if(file.type !== "folder") return;

    let toUpdate = await FileDataBase.getFilesInLocation(fileId)
    for (const element of toUpdate){
        await recursiveUpdateOnwer(element.id, targetId)
    };

}

async function updateFolder(fileId, targetUserId, newRole) {

    //stop the recursion one a file is found
    let file = await FileDataBase.getFileById(fileId);
    if(file && file.type === "file") return;


    let filesToUpdate = await FileDataBase.getFilesInLocation(fileId)
    //go over all the subfiles/folders of the current folder
    for (const element of filesToUpdate){

        //get the direct permission of the file, if exists
        let directPerm = await permissionsDatabase.getPermission(element.id, targetUserId)

        //check if tthe current direct permission is lower or equal, then delete it
        if(directPerm && (permissions.isBigger(newRole, directPerm.role) || newRole === directPerm.role)) {
           await permissionsDatabase.deletePermission(element.id, targetUserId)
        }

        await updateFolder(element.id, targetUserId, newRole)
    };
}



async function deletePermission(fileId, requesterId, targetUserId) {
    // Validate existence and check if permission actually exists to edit
    const validation = await valid.deletePermission(fileId, requesterId, targetUserId)
    if (validation != errors.OK) return validation

    // Perform the update
    await permissionsDatabase.deletePermission(fileId, targetUserId)
    return errors.OK
}


async function getFilePermission(fileId, requesterId) {

    const validation =  await valid.getFilePermission(fileId, requesterId)
    if (validation != errors.OK) return validation

    let returnVal = []
    let users = []

    while(fileId !== "0"){

        let directPerms = await permissionsDatabase.getFilePermission(fileId);

        directPerms.forEach(element => {

            if (users.find(x => x === element.userId) === undefined){
            returnVal.push({userId : element.userId,
                    role : element.role
                })
            users.push(element.userId)
            }
        });

        let file = await FileDataBase.getFileById(fileId)
        if(fileId) fileId = file.parentId
        else break;
    }

    return returnVal
}



module.exports = {
    addPermission,
    editPermission,
    deletePermission,
    getFilePermission,
}