const database = require('../models/database/fileDataBase.js');
const userModel = require('../services/users');
const errors = require('../utils/errors.js');
const canAct = require('../models/permissionsPublic.js');
const perDataBase = require('../models/database/permissionsDataBase.js');


function addPermission(fileId, requesterId, targetUserId, newRole) {

    // Validate existence and check if permission actually exists to edit
    if(!newRole) return errors.MISSING_VARS;
    let ans = generalValidation(fileId, requesterId, targetUserId);
    if (ans !== errors.OK) return ans;

    // Security Check: Does the REQUESTER have the right to add permissions?
    if(!canAct.hasPermission('ADD_PERMISSION', fileId, requesterId)) {
        return errors.NO_PERMISSION;
    }

    //can't add a new permission if there's already an existing one
    if(canAct.getPermission(fileId, targetUserId) !== undefined) return errors.PERMISSION_ALREADY_EXSITS;

    // can't add a new owner
    if (newRole == 'OWNER') return errors.INVALID_REQUEST;

    return errors.OK;
}


function editPermission(fileId, requesterId, targetUserId, newRole) {

    // Validate existence and check if permission actually exists to edit
    if(!newRole) return errors.MISSING_VARS;
    let ans = generalValidation(fileId, requesterId, targetUserId);
    if (ans !== errors.OK) return ans;

    // Security Check: Does the REQUESTER have rights to edit permissions?
    if(!canAct.hasPermission('EDIT_PERMISSION', fileId, requesterId) && requesterId !== 'drive') {
        return errors.NO_PERMISSION;
    }    

    let owner = database.getFileById(fileId)?.hostId
    if(owner === targetUserId && requesterId !== 'drive') return errors.INVALID_REQUEST
    
    //can't change non-exsistant settings
    if(canAct.getPermission(fileId, targetUserId) === undefined) return errors.PERMISSION_NOT_FOUND;

    //a file can't have a permission lower than it's father
    let inheritedPerms = canAct.getInheritedPer(fileId, targetUserId);
    if(inheritedPerms && canAct.isBigger(inheritedPerms, newRole)) return errors.SONS_PERMISSION_LOWER_THAN_FATHER;

    return errors.OK;
}


function deletePermission(fileId, requesterId, targetUserId) {

    let ans = generalValidation(fileId, requesterId, targetUserId);
    if (ans !== errors.OK) return ans;

    // Security Check: Does the REQUESTER have rights to delete permissions?
    if(!canAct.hasPermission('DELETE_PERMISSION', fileId, requesterId)) {
        return errors.NO_PERMISSION;
    }    
    
    //cannot delete non-exsistant settings
    if (canAct.getPermission(fileId, targetUserId) === undefined) return errors.PERMISSION_NOT_FOUND;

    //cannot erase owner
    if (perDataBase.getOwner(fileId) === targetUserId) return errors.INVALID_REQUEST;

    if (canAct.getInheritedPer(fileId, targetUserId) !== undefined) return errors.SONS_PERMISSION_LOWER_THAN_FATHER

    return errors.OK;
}


async function getFilePermission(fileId, requesterId) {

    if (!fileId || !requesterId) return errors.MISSING_VARS;

    const requester = await userModel.getUserByID(requesterId);

    if (database.getFileById(fileId) == undefined) return errors.FILE_NOT_FOUND;
    if(requester) return errors.USER_NOT_FOUND;

    // Check if the requester is allowed to see permissions
    if(!canAct.hasPermission('GET_PERMISSION', fileId, requesterId)) {
        return errors.NO_PERMISSION;
    }
    return errors.OK;
}


async function generalValidation(fileId, requesterId, targetUserId) {

    if (fileId=== undefined || targetUserId === undefined || requesterId === undefined) return errors.MISSING_VARS;

    const requester = await userModel.getUserByID(requesterId);
    const targetUser = await userModel.getUserByID(targetUserId);

    if(requester == undefined && requesterId !== 'drive') return errors.USER_NOT_FOUND;
    if(targetUser) return errors.USER_NOT_FOUND;
    if(database.getFileById(fileId) == undefined) return errors.FILE_NOT_FOUND;

    return errors.OK;
}

module.exports = {
    addPermission, 
    editPermission,
    deletePermission,
    getFilePermission,
}