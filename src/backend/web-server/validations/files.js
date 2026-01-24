const database = require('../services/files.js')
const userModel = require('../services/users')
const errors = require('../utils/errors.js');
const canAct = require ('../models/permissionsPublic.js');
const {use} = require("express/lib/application");

async function addFile(fileName, data, type, mimType, host_id, parentId){

    if (fileName === undefined || ("file" !== type && type !== "folder") || host_id === undefined || parentId == undefined) return {status: errors.MISSING_VARS}

    if (type == "file" && (data === undefined || mimType === undefined)) return {status: errors.MISSING_VARS}
    if (type == "folder" && ((data !== undefined) || mimType !== undefined)) return {status: errors.INVALID_REQUEST}

    const host = await userModel.getUserByID(host_id)
    if (host === undefined) return {status: errors.USER_NOT_FOUND};

    if (await database.getFileById(parentId) === undefined && parentId !== '0') return {status : errors.FILE_NOT_FOUND};

    return {status : errors.OK};
}


async function getUserFile(userTarg) {

    if (userTarg === undefined) return errors.MISSING_VARS

    const targ = await userModel.getUserByID(userTarg)
    if (targ === undefined) return errors.USER_NOT_FOUND

    return errors.OK
}   


async function getFile(id, userId) {

    if (id === undefined) return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);

    if (user === undefined) return errors.USER_NOT_FOUND

    let fileMeta = await database.getFileById(id);
    if (!fileMeta) return errors.FILE_NOT_FOUND;

    if (!(await canAct.hasPermission("GET_FILE", id, userId))) return errors.NO_PERMISSION

    return errors.OK
}


async function deleteFile(userId, id) {

    if (id === undefined) return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);

    if (user === undefined) return errors.USER_NOT_FOUND

    let file = await database.getTrashedFileById(id) 
    if(file === undefined) return errors.FILE_NOT_FOUND

    return errors.OK
}

async function searchFile(userId, content) {

    if (content === undefined || content == '' || userId === undefined) 
        return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);

    if (user === undefined) return errors.USER_NOT_FOUND

    return errors.OK
}


async function changeName(id, userId,  fileName){

    if (id === undefined || fileName ===  undefined || userId === undefined) return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);
    if (user === undefined) return errors.USER_NOT_FOUND

    if(await database.getFileById(id) === undefined) return errors.FILE_NOT_FOUND

    if(!(await canAct.hasPermission("CHANGE_FILE_NAME", id, userId))) return errors.NO_PERMISSION

    return errors.OK
}


async function changeContent(id, userId, content){

    if(id === undefined || content === undefined || userId === undefined) return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);
    if (user === undefined) return errors.USER_NOT_FOUND

    let file = await database.getFileById(id)

    if(file === undefined) return errors.FILE_NOT_FOUND
    if (file.type == "folder" ) return errors.INVALID_REQUEST

    if(!(await canAct.hasPermission("CHANGE_FILE_CONTENT", id, userId))) return errors.NO_PERMISSION

    return errors.OK
}

async function star(userId, id) {
    if(!userId || !id) return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);
    if (user === undefined) return errors.USER_NOT_FOUND

    let file = await database.getFileById(id)
    if(file === undefined) return errors.FILE_NOT_FOUND
    
    if(!(await canAct.hasPermission("GET_FILE", id, userId))) return errors.NO_PERMISSION

    if(file.starred.includes(userId)) return errors.INVALID_REQUEST

    return errors.OK
}


async function unstar(userId, id) {
    if(!userId || !id) return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);
    if (user === undefined) return errors.USER_NOT_FOUND

    let file = await database.getFileById(id)
    if(file === undefined) return errors.FILE_NOT_FOUND
    
    if(!(await canAct.hasPermission("GET_FILE", id, userId))) return errors.NO_PERMISSION

    console.log(file.starred)
    if(!file.starred.includes(userId)) return errors.INVALID_REQUEST

    return errors.OK
}

async function restore(userId, id) {
    if(!userId && !id) return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);
    if (user === undefined) return errors.USER_NOT_FOUND

    let file = await database.getTrashedFileById(id)
    if(file === undefined) return errors.FILE_NOT_FOUND
    
    if(!(await canAct.hasPermission("DELETE_FILE", id, userId))) return errors.NO_PERMISSION

    if(!file.isTrashed) return errors.INVALID_REQUEST

    let parent = await database.getTrashedFileById(file.parentId)
    if(file.parentId !== "0" && parent && (await database.isTrashed(parent.id))) return errors.INVALID_REQUEST

    return errors.OK
}

async function move(fileId, userId, newLoc) {

    if (fileId === undefined || userId === undefined || newLoc === undefined) return errors.MISSING_VARS

    const user = await userModel.getUserByID(userId);
    if (user === undefined) return errors.USER_NOT_FOUND

    let file = await database.getFileById(fileId)
    let file2 =  await database.getFileById(newLoc)
    if(file === undefined || (file2 === undefined && newLoc !=="0")) return errors.FILE_NOT_FOUND

    if(!(await canAct.hasPermission("DELETE_FILE", fileId, userId))) return errors.NO_PERMISSION
    if(!(await canAct.hasPermission("CHANGE_FILE_CONTENT", newLoc,  userId)) && newLoc !== "0") return errors.NO_PERMISSION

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