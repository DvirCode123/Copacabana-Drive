const permissionsDatabase = require('./database/permissionsDataBase.js')
const FileDataBase = require('./database/fileDataBase.js')
const errors = require('../utils/errors.js')
const permissions = require('./permissionsPublic')
const valid = require('../validations/permissions.js')


function addPermission(fileId, requesterId, targetUserId, newRole) {

    // Validate existence of file and target user
    const validation =  valid.addPermission(fileId, requesterId, targetUserId, newRole);

    if (validation != errors.OK){
        if (validation === errors.PERMISSION_ALREADY_EXSITS && unremoveItem(targetUserId, fileId)) {
            return errors.OK
        } else return validation
    };

    
    // Perform the action
    permissionsDatabase.addPermission(fileId, targetUserId, newRole);

    // change setting for every subfile that has a lower (or equal) permission 
    updateFolder(fileId, targetUserId, newRole);
    return errors.OK;
    
}


function unremoveItem(userId, id) {

    let file = FileDataBase.getFileById(id)
    let perm = permissions.getPermission(id, userId)

    if (file && perm && file.unseen.find( x => x===userId) !== undefined){
        FileDataBase.removeFromUnseen(id, userId)
        return true
    } return false

}

function editPermission(fileId, requesterId, targetUserId, newRole) {

    let validation =  valid.editPermission(fileId, requesterId, targetUserId, newRole)
    if (validation != errors.OK) return validation


    if(newRole === "OWNER") validation = handleOwner(fileId, requesterId, targetUserId);
    if(validation != errors.OK) return validation

    //if there's a direct (not inherited) permission already, change it.
    if (permissionsDatabase.getPermission(fileId, targetUserId) !== undefined)
        permissionsDatabase.changePermissions(fileId, targetUserId, newRole)
    //else, create a new permission in the database
    else permissionsDatabase.addPermission(fileId, targetUserId, newRole)

    updateFolder(fileId, targetUserId, newRole)
    return errors.OK
}


function handleOwner(fileId, requesterId, targetId){

    if (!permissions.hasPermission("TRANSFER_OWNER", fileId, requesterId)) return errors.NO_PERMISSION;
    let ans = valid.editPermission(fileId,  'drive' , requesterId, "EDITOR")
    if(ans != errors.OK) return ans

    console.log("bye")

    let owner = FileDataBase.getFileById(fileId).hostId;
    permissionsDatabase.changePermissions(fileId, owner, "EDITOR")

    recursiveUpdateOnwer(fileId, targetId)

    return errors.OK

}

function recursiveUpdateOnwer(fileId, targetId) {

    if(!fileId || FileDataBase.getFileById(fileId) === undefined) return
    FileDataBase.editHostId(fileId, targetId)

    let file = FileDataBase.getFileById(fileId)   
    if(file.type !== "folder") return;

    let toUpdate = FileDataBase.getFilesInLocation(fileId)
    toUpdate.forEach(element => {
        recursiveUpdateOnwer(element.id, targetId)
    });

}

function updateFolder(fileId, targetUserId, newRole) {

    //stop the recursion one a file is found
    let file = FileDataBase.getFileById(fileId);
    if(file && file.type === "file") return;


    let filesToUpdate = FileDataBase.getFilesInLocation(fileId)
    //go over all the subfiles/folders of the current folder
    filesToUpdate.forEach(element => {

        //get the direct permission of the file, if exists
        let directPerm = permissionsDatabase.getPermission(element.id, targetUserId)

        //check if tthe current direct permission is lower or equal, then delete it
        if(directPerm && (permissions.isBigger(newRole, directPerm.role) || newRole === directPerm.role)) {
           permissionsDatabase.deletePermission(element.id, targetUserId)
        }

        updateFolder(element.id, targetUserId, newRole)
    });
}



function deletePermission(fileId, requesterId, targetUserId) {
    // Validate existence and check if permission actually exists to edit
    const validation =  valid.deletePermission(fileId, requesterId, targetUserId)
    if (validation != errors.OK) return validation

    // Perform the update
    permissionsDatabase.deletePermission(fileId, targetUserId)
    return errors.OK
}


function getFilePermission(fileId, requesterId) {

    const validation =  valid.getFilePermission(fileId, requesterId)
    if (validation != errors.OK) return validation

    let returnVal = []
    let users = []

    while(fileId !== "0"){

        let directPerms = permissionsDatabase.getFilePermission(fileId);

        directPerms.forEach(element => {

            if (users.find(x => x === element.userId) === undefined){
            returnVal.push({userId : element.userId,
                    role : element.role
                })
            users.push(element.userId)
            }
        });

        let file = FileDataBase.getFileById(fileId)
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