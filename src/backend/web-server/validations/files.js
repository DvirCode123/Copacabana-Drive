const database = require('../models/database/fileDataBase.js')
const userModel = require('../models/database/userDataBase.js')
const errors = require('../utils/errors.js');
const canAct = require ('../models/permissionsPublic.js');



function addFile(fileName, data, type, mimType, host_id, parentId){

    if (fileName === undefined || ("file" !== type && type !== "folder") || host_id === undefined || parentId == undefined) return {status: errors.MISSING_VARS}

    if (type == "file" && (data === undefined || mimType === undefined)) return {status: errors.MISSING_VARS}
    if (type == "folder" && ((data !== undefined) || mimType !== undefined)) return {status: errors.INVALID_REQUEST}

    if (userModel.getUserById(host_id) === undefined) return {status: errors.USER_NOT_FOUND};

    if (database.getFileById(parentId) === undefined && parentId !== '0') return {status : errors.FILE_NOT_FOUND};

    return {status : errors.OK};
}


function getUserFile(userTarg) {

    if (userTarg === undefined) return errors.MISSING_VARS
    if (userModel.getUserById(userTarg) === undefined) return errors.USER_NOT_FOUND

    return errors.OK
}   


function getFile(id, userId) {

    if (id === undefined) return errors.MISSING_VARS

    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    let fileMeta = database.getFileById(id);
    if (!fileMeta) return errors.FILE_NOT_FOUND;

    if (!canAct.hasPermission("GET_FILE", id, userId)) return errors.NO_PERMISSION

    return errors.OK
}


function deleteFile(userId, id) {

    if (id === undefined) return errors.MISSING_VARS

    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    let file = database.getTrashedFileById(id) 
    if(file === undefined) return errors.FILE_NOT_FOUND

    return errors.OK
}



function searchFile(userId, content) {

    if (content === undefined || content == '' || userId === undefined) 
        return errors.MISSING_VARS

    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    return errors.OK
}


function changeName(id, userId,  fileName){

    if (id === undefined || fileName ===  undefined || userId === undefined) return errors.MISSING_VARS

    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    if(database.getFileById(id) === undefined) return errors.FILE_NOT_FOUND

    if(!canAct.hasPermission("CHANGE_FILE_NAME", id, userId)) return errors.NO_PERMISSION

    return errors.OK
}


function changeContent(id, userId, content){

    if(id === undefined || content === undefined || userId === undefined) return errors.MISSING_VARS
    
    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    let file = database.getFileById(id)

    if(file === undefined) return errors.FILE_NOT_FOUND
    if (file.type == "folder" ) return errors.INVALID_REQUEST

    if(!canAct.hasPermission("CHANGE_FILE_CONTENT", id, userId)) return errors.NO_PERMISSION

    return errors.OK
}

function star(userId, id) {

    if(!userId || !id) return errors.MISSING_VARS

    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    let file = database.getFileById(id)
    if(file === undefined) return errors.FILE_NOT_FOUND
    
    if(!canAct.hasPermission("GET_FILE", id, userId)) return errors.NO_PERMISSION

    if(file.starred.includes(userId)) return errors.INVALID_REQUEST

    return errors.OK
}


function unstar(userId, id) {

    if(!userId || !id) return errors.MISSING_VARS

    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    let file = database.getFileById(id)
    if(file === undefined) return errors.FILE_NOT_FOUND
    
    if(!canAct.hasPermission("GET_FILE", id, userId)) return errors.NO_PERMISSION

    console.log(file.starred)
    if(!file.starred.includes(userId)) return errors.INVALID_REQUEST

    return errors.OK
}

function restore(userId, id) {
    if(!userId && !id) return errors.MISSING_VARS

    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    let file = database.getTrashedFileById(id)
    if(file === undefined) return errors.FILE_NOT_FOUND
    
    if(!canAct.hasPermission("DELETE_FILE", id, userId)) return errors.NO_PERMISSION

    if(!file.isTrashed) return errors.INVALID_REQUEST

    let parent = database.getTrashedFileById(file.parentId)
    if(file.parentId !== "0" && parent && database.isTrashed(parent)) return errors.INVALID_REQUEST

    return errors.OK
}

function move(fileId, userId, newLoc) {

    if (fileId === undefined || userId === undefined || newLoc === undefined) return errors.MISSING_VARS

    if (userModel.getUserById(userId) === undefined) return errors.USER_NOT_FOUND

    let file = database.getFileById(fileId)
    let file2 =  database.getFileById(newLoc)
    if(file === undefined || (file2 === undefined && newLoc !=="0")) return errors.FILE_NOT_FOUND

    if(!canAct.hasPermission("DELETE_FILE", fileId, userId)) return errors.NO_PERMISSION
    if(!canAct.hasPermission("CHANGE_FILE_CONTENT", newLoc,  userId) && newLoc !== "0") return errors.NO_PERMISSION

    return errors.OK
}

module.exports = {
    addFile,
    searchFile,
    getUserFile,
    getFile,
    changeName,
    deleteFile,
    changeContent,
    star,
    unstar,
    restore,
    move
}