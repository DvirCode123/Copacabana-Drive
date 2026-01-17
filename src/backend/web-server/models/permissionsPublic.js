const permissionsDatabase = require('./database/permissionsDataBase.js')
const files = require("./database/fileDataBase.js")

// Mapping actions to required permission levels.
// Empty string '' implies that the lowest level (0) is sufficient,
// provided the user exists in the permission DB.
const ACTION_PERMISSIONS = {
  GET_FILE: 'VIEWER',         
  ADD_FILE: '',
  SEARCH_FILE: 'VIEWER',
  DELETE_FILE: 'OWNER',
  RESTORE_FILE: 'OWNER',
  CHANGE_FILE_CONTENT: 'EDITOR',
  CHANGE_FILE_NAME: 'EDITOR',
  ADD_PERMISSION: 'EDITOR',
  EDIT_PERMISSION: 'EDITOR',
  DELETE_PERMISSION: 'EDITOR',
  GET_PERMISSION: 'VIEWER',
  TRANSFER_OWNER: 'OWNER' ,
  MOVE_FILE: 'OWNER'
}

// Numeric representation of roles for comparison
const PERMISSION_LEVELS = {
  'VIEWER': 1,
  'EDITOR': 2,
  'OWNER': 3,
  '': 0
}

/**
 * Checks if a user has sufficient privileges for an action on a file.
 * @returns {boolean} true if allowed, false otherwise.
 */
function hasPermission(action, fileId, userId) {
    // Get the user's current role on the file
    let userPermission = getPermission(fileId, userId)

    // If user has NO entry in the DB for this file, they have no access
    let role = ''
    if (userPermission !== undefined) role  = userPermission.role

    // Compare the user's role level against the required level
    return PERMISSION_LEVELS[role] >= PERMISSION_LEVELS[ACTION_PERMISSIONS[action]]
}


function isBigger(perm1, perm2) {
  return PERMISSION_LEVELS[perm1] > PERMISSION_LEVELS[perm2]
}

function getPermission(fileId, userId) {
   let direct = permissionsDatabase.getPermission(fileId, userId);
   if (direct !== undefined) return direct
   return getInheritedPer(fileId, userId)
}

function getInheritedPer(fileId, userId) {

  let file = files.getFileById(fileId)
  if(!file) return undefined
  fileId = file.parentId
  let currPer = undefined

  while (fileId !== "0") {
    //if the current folder has a direct permission, return it
    currPer = permissionsDatabase.getPermission(fileId, userId);
    if (currPer !== undefined) return currPer
    //now check the father folder
    fileId = files.getFileById(fileId).parentId
  }

  //in case there's no permission to any father for that specific user, return undefined
  return undefined

}

module.exports = {
    hasPermission,
    isBigger,
    getPermission,
    getInheritedPer
}