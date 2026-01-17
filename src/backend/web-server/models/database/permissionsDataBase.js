// In-memory permissions database
/**
 * @type {Array<{
 * fileId: Number,
 * userId: Number, 
 * role: String // role can be 'owner', 'editor', 'viewer', or '' 
 * }>}
 */
let permissions = []

/**
 * Adds a new permission to the database.
 * If a permission already exists for this user and file, it updates the role instead of creating a duplicate.
 * @param {Number} fileId - The ID of the file.
 * @param {Number} userId - The ID of the user.
 * @param {String} role - The role to assign (e.g., 'OWNER', 'EDITOR', 'viewer').
 */
function addPermission(fileId, userId, role) {
    if (fileId === undefined || userId === undefined || role === undefined) return;

    // Check if permission already exists to avoid duplicates
    let existingPerm = getPermission(fileId, userId);
    if(!existingPerm){
        let permission = {
            fileId : fileId,
            userId : userId,
            role: role,
            hidden : false
        }
        permissions.push(permission)
    }
}

/**
 * Updates the role of an existing permission.
 * Does nothing if the permission does not exist.
 * @param {Number} fileId - The ID of the file.
 * @param {Number} userId - The ID of the user.
 * @param {String} role - The new role to assign.
 */
function changePermissions(fileId, userId, role) {
    let per = getPermission(fileId, userId)
    if (!['VIEWER','EDITOR','OWNER'].includes(role))
        return
    
    if (per) {
        per.role = role
    }
}

/**
 * Retrieves all permissions associated with a specific file.
 * @param {Number} fileId - The ID of the file.
 * @returns {Array<Object>} - An array of permission objects.
 */
function getFilePermission(fileId) {
    return permissions.filter(x => x.fileId === fileId)
}

/**
 * Retrieves all permissions associated with a specific user.
 * @param {Number} userId - The ID of the user.
 * @returns {Array<Object>} - An array of permission objects.
 */
function getUserPermission(userId) {
    return permissions.filter( x=> x.userId == userId)
}

/**
 * Retrieves a specific permission object for a user on a file.
 * @param {Number} fileId - The ID of the file.
 * @param {Number} userId - The ID of the user.
 * @returns {Object|undefined} - The permission object if found, otherwise undefined.
 */
function getPermission(fileId, userId) {
    return permissions.find(x => x.userId === userId && x.fileId == fileId)
}

/**
 * Deletes a specific permission from the database.
 * @param {Number} fileId - The ID of the file.
 * @param {Number} userId - The ID of the user.
 */
function deletePermission(fileId, userId) {
    permissions = permissions.filter(x => !(x.fileId == fileId && x.userId == userId))
}


function getOwner(fileId) {
    return permissions.find(x => x.fileId == fileId && x.role == 'OWNER').userId
}

function getOwnerShip(userId) {
    return permissions.filter(x => x.userId == userId && x.role === "OWNER")
}


function hide(fileId, userId) {
    
}

module.exports = {
    addPermission,
    changePermissions,
    getFilePermission,
    getUserPermission,
    deletePermission,
    getPermission,
    getOwner,
    getOwnerShip
}