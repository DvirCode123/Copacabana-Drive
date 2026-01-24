const mongoose = require('mongoose');
const File = require('../models/database/files');

async function addFile(fileName, type, mimType, host_id, parentId) {
    let file = new File(
        {fileName : fileName,
        type : type,
        mimType : mimType,
        hostId : host_id,
        parentId : parentId, 
        createdTime : new Date(),
        lastUpdated : new Date(),
        isTrashed : false,
        starred : [],
        unseen : []
        })
    await file.save();
    return file._id;
}
async function addFolder(fileName, type, host_id, parentId){
    let file = new File (
        {fileName : fileName,
        type : type,
        hostId : host_id,
        parentId : parentId, 
        createdTime : new Date(),
        lastUpdated : new Date(),
        isTrashed : false,
        starred : [],
        unseen : []
        })
    await file.save();
    return file._id;
}
/**
 * Updates the 'lastUpdated' timestamp of a file to the current time.
 * @param {Number} fileId 
 */
async function updateTime(fileId) {
    const fileRead = await getFileById(fileId)
    if(fileRead) {
        const file = await File.findById(fileRead._id)
        file.lastUpdated = new Date()
        await file.save();
    }
}

/**
 * Retrieves a file by its ID.
 * @param {Number} id 
 */
async function getFileById(id) {

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return undefined;
    }

    const file = await File.findById(id).lean();

    if (file && !file.isTrashed){
        return {...file, id:file._id}
    } return undefined
}

/**
 * Retrieves all files located in a specific folder.
 * @param {Number} curr_loc - ID of the parent folder
 */
async function getFilesInLocation(curr_loc){
    const items = await File.find({
        parentId: curr_loc,
        isTrashed: false
    }).lean();
    
    let ans = []
    for (const element of items){
        ans.push({...element, id: element._id })
    }
    console.log(ans)
    return ans
}
/**
 * Deletes a file from the database by its ID.
 * @param {Number} id 
 */
async function deleteFileById(id){
    await File.findByIdAndDelete(id);
}
/**
 * Renames a specific file.
 * @param {Number} id 
 * @param {String} newName 
 */
async function changeFileName(id, newName) {
    const fileRead = await getFileById(id);

    if (!fileRead) return false;
    const file = await File.findById(fileRead._id)
    file.fileName = newName;
    await file.save();
    return true;
}

/**
 * returns  a list of all files inside a folder
 * @param {String} content 
 * @returns {List} a list of all files inside a folder
 */
async function getFilesWithName(content) {
    const files = await File.find({
        fileName: { $regex: content, $options: 'i' },
        isTrashed: false
    }).lean();
    
    let ans = []
    for (const element of files){
        ans.push({...element, id: element._id })
    }
    return ans
}

/**
 * marking a file as trashed
 * @param {int} id 
 */
async function trashFile(id) {
    const fileRead = await getFileById(id);
    if (!fileRead) return;
    const file = await File.findById(fileRead._id)
    file.isTrashed = true;
    await file.save();
}
/**
 * checking rather a file with id is trashed
 * @param {int} id  
 */
async function isTrashed(id) {
    const file = await getTrashedFileById(id);
    if (!file) return;
    return file.isTrashed;
}
/**
 * marking a file as starred
 * @param {int} fileId 
 */
async function star(fileId, userId) {
    const fileRead = await getFileById(fileId);
    if (!fileRead) return;
    const file = await File.findById(fileRead._id)
    file.starred.push(userId);
    await file.save();
}
/**
 * unmarking a file as starred
 * @param {int} fileId 
 */
async function unstar(fileId, userId) {
    const fileRead = await getFileById(fileId);
    if (!fileRead) return;
    const file = await File.findById(fileRead._id)
    file.starred = file.starred.filter( x => x !== userId);
    await file.save();
}
/**
 * removing a file (restoring) from trash
 * @param {int} fileId 
 * @returns 
 */
async function untrash(fileId) {
    const fileRead = await getTrashedFileById(fileId);
    if (!fileRead) return;
    const file = await File.findById(fileRead._id)
    file.isTrashed = false;
    await file.save();
}
async function getTrashedFileById(fileId) {

    if (!mongoose.Types.ObjectId.isValid(fileId)) {
        return undefined;
    }

    const file = await File.findById(fileId).lean();
    if(file) return {...file, id:file._id};
    return undefined;
}
async function moveFileToRoot(fileId) {
    let fileRead = await getTrashedFileById(fileId)
    if (fileRead) {
        const file = await File.findById(fileRead._id)
        file.parentId = "0"
        await file.save();
    }
}
async function getTrashedFilesInLocation(curr_loc){
    const files = await File.find({
        parentId : curr_loc,
    }).lean();
    
   let ans = []
    for (const element of files){
        ans.push({...element, id: element._id })
    }
    return ans
}

async function moveFile(id, newLoc) {
    let fileRead = await getTrashedFileById(id)
    if (fileRead) {
        const file = await File.findById(fileRead._id)
        file.parentId = newLoc;
        await file.save();
    }
}
async function editHostId(id, host){
    let fileRead = await getTrashedFileById(id)
    if (fileRead) {
        const file = await File.findById(fileRead._id)
        file.hostId = host
        await file.save()
    }
    
}
async function addToUnseen(fileId, userId) {
    let fileRead = await getTrashedFileById(fileId)
    if (fileRead) {
        const file = await File.findById(fileRead._id)
        file.unseen.push(userId)
        await file.save();
    }
}

async function removeFromUnseen(fileId, userId) {
    let fileRead = await getTrashedFileById(fileId)
    if (fileRead) {
        const file = await File.findById(fileRead._id)
        file.unseen = file.unseen.filter(x => x !== userId);
        await file.save();
    }
}

// Export the functions
module.exports = {
    addFile,
    addFolder,
    updateTime,
    getFileById,
    deleteFileById,
    changeFileName,
    getFilesInLocation,
    getFilesWithName,
    trashFile,
    isTrashed,
    star,
    unstar,
    untrash,
    getTrashedFileById,
    moveFileToRoot,
    getTrashedFilesInLocation,
    moveFile,
    editHostId,
    addToUnseen,
    removeFromUnseen
}