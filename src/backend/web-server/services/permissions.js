const mongoose = require('mongoose');
const Perm = require('../models/database/permissions');

/**
 * Adds a new permission to the database.
 * If a permission already exists for this user and file, it updates the role instead of creating a duplicate.
 * @param {Number} fileId - The ID of the file.
 * @param {Number} userId - The ID of the user.
 * @param {String} role - The role to assign (e.g., 'OWNER', 'EDITOR', 'viewer').
 */
async function addPermission(fileId, userId, role) {
    if (fileId === undefined || userId === undefined || role === undefined) return;

    let permission = new Perm({
        fileId : fileId,
        userId : userId,
        role: role,
    })
    await permission.save();
    
}

/**
 * Updates the role of an existing permission.
 * Does nothing if the permission does not exist.
 * @param {Number} fileId - The ID of the file.
 * @param {Number} userId - The ID of the user.
 * @param {String} role - The new role to assign.
 */
async function changePermissions(fileId, userId, role) {
    let per = await getPermission(fileId, userId)
    if (!['VIEWER','EDITOR','OWNER'].includes(role))
        return
    
    if (per) {
        per.role = role;
        await per.save();
    }
}

/**
 * Retrieves all permissions associated with a specific file.
 * @param {Number} fileId - The ID of the file.
 */
async function getFilePermission(fileId) {
    return await Perm.find({ fileId : fileId });
}

/**
 * Retrieves all permissions associated with a specific user.
 * @param {Number} userId - The ID of the user.
 */
async function getUserPermission(userId) {
    return await Perm.find({ userId });
}


/**
 * Retrieves a specific permission object for a user on a file.
 * @param {Number} fileId - The ID of the file.
 * @param {Number} userId - The ID of the user.
 */
async function getPermission(fileId, userId) {
    let ans = await Perm.findOne({ fileId, userId });
    if(!ans) return undefined;
    return ans;
}

/**
 * Deletes a specific permission from the database.
 * @param {Number} fileId - The ID of the file.
 * @param {Number} userId - The ID of the user.
 */
async function deletePermission(fileId, userId) {
    await Perm.deleteOne({ fileId, userId });
}


async function getOwner(fileId) {
    const perm = await Perm.findOne({ fileId, role: 'OWNER' });
    return perm?.userId;
}

async function getOwnerShip(userId) {
    return await Perm.find({ userId, role: 'OWNER' });
}

async function editOwner(fileId, userId) {
    const currOwner = await getOwner(fileId)
    const perm = await getPermission(fileId, currOwner)
    perm.userId = userId
    await perm.save()
}


module.exports = {
    addPermission,
    changePermissions,
    getFilePermission,
    getUserPermission,
    deletePermission,
    getPermission,
    getOwner,
    getOwnerShip,
    editOwner
}