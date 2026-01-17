/**
 * @type {Array<{
 * id: String, 
 * fileName: String, 
 * type: String, 
 * //mimtype : String,
 * hostId: Number, 
 * parentId: Number, 
 * createdTime: Date, 
 * lastUpdated: Date
 * }>}
 */
const files = new Map();
/**
 * Adds a new file to the database.
 * @param {Number} id - Unique file ID
 * @param {String} fileName - Name of the file
 * @param {String} type - 'file' or 'folder'
 * @param {String} mimType - file type
 * @param {Number} host_id - ID of the owner
 * @param {Number} parentId - ID of the parent folder
 */
function addFile(id, fileName, type, mimType, host_id, parentId) {
    let file = 
        {id : id,
        fileName : fileName,
        type : type,
        mimType : mimType,
        hostId : host_id,
        parentId : parentId, 
        createdTime : new Date(),
        lastUpdated : new Date(),
        isTrashed : false,
        starred : [],
        unseen : []
        }
    files.set(id, file);
}
function addFolder(id, fileName, type, host_id, parentId){
    let file = 
        {id : id,
        fileName : fileName,
        type : type,
        hostId : host_id,
        parentId : parentId, 
        createdTime : new Date(),
        lastUpdated : new Date(),
        isTrashed : false,
        starred : [],
        unseen : []
        }
    files.set(id, file);
}
/**
 * Updates the 'lastUpdated' timestamp of a file to the current time.
 * @param {Number} fileId 
 */
function updateTime(fileId) {
    const file = getFileById(fileId)
    if (file){
        file.lastUpdated = new Date()
    }
}
/**
 * Retrieves a file by its ID.
 * @param {Number} id 
 * @returns {Object|undefined}
 */
function getFileById(id) {
    let file = files.get(id)
    if(file && !file.isTrashed) return file
    return undefined
}
/**
 * Retrieves all files located in a specific folder.
 * @param {Number} curr_loc - ID of the parent folder
 * @returns {Array}
 */
function getFilesInLocation(curr_loc){
    return Array.from(files.values()).filter(x => x.parentId === curr_loc && !x.isTrashed)
}
/**
 * Deletes a file from the database by its ID.
 * @param {Number} id 
 */
function deleteFileById(id){
    files.delete(id)
}
/**
 * Renames a specific file.
 * @param {Number} id 
 * @param {String} newName 
 * @returns {Boolean} True if successful, false if file not found
 */
function changeFileName(id, newName) {
    const file = getFileById(id);
    if (!file) return false;
    file.fileName = newName;
    return true;
}
/**
 * returns  a list of all files inside a folder
 * @param {String} content 
 * @returns {List} a list of all files inside a folder
 */
function getFilesWithName(content) {
    return Array.from(files.values()).filter(x => x.fileName.includes(content) && !x.isTrashed)
}
/**
 * marking a file as trashed
 * @param {int} id 
 */
function trashFile(id) {
    const file = getFileById(id);
    if (!file) return;
    file.isTrashed = true;
}
/**
 * checking rather a file with id is trashed
 * @param {int} id 
 * @returns {boolean} 
 */
function isTrashed(id) {
    const file = getTrashedFileById(id);
    if (!file) return;
    return file.isTrashed;
}
/**
 * marking a file as starred
 * @param {int} fileId 
 */
function star(fileId, userId) {
    const file = getFileById(fileId);
    if (!file) return;
    file.starred.push(userId);
}
/**
 * unmarking a file as starred
 * @param {int} fileId 
 */
function unstar(fileId, userId) {
    const file = getFileById(fileId);
    if (!file) return;
    file.starred = file.starred.filter( x => x!= userId);
}
/**
 * removing a file (restoring) from trash
 * @param {int} fileId 
 * @returns 
 */
function untrash(fileId) {
    const file = getTrashedFileById(fileId);
    if (!file) return;
    file.isTrashed = false;
}
function getTrashedFileById(fileId) {
    let file = files.get(fileId)
    return file
}
function moveFileToRoot(fileId) {
    let file = files.get(fileId)
    if (file) file.parentId = "0"
}
function getTrashedFilesInLocation(curr_loc){
    return Array.from(files.values()).filter(x => x.parentId === curr_loc)
}
function moveFile(id, newLoc) {
    let file = files.get(id)
    if (file) file.parentId = newLoc
}
function editHostId(id, host){
    let file = files.get(id)
    if (file) file.hostId = host
}
function addToUnseen(fileId, userId) {
    let file = files.get(fileId)
    if (file) file.unseen.push(userId)
}

function removeFromUnseen(fileId, userId) {
    let file = files.get(fileId)
    if (file) file.unseen = file.unseen.filter(x => x !== userId)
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