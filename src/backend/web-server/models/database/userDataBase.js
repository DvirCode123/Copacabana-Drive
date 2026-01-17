const errors = require('../../utils/errors.js');

// In-memory user database
/** * @type {Array<{id: Number, userName: String, gmail: String, password: String, image: String}>} 
 */
const users = []
const crypto = require('crypto');

/**
 * Adds a new user to the database.
 * @param {String} userName - The email address
 * @param {String} firstName - User's first name
 * @param {string} lastName - User's last name
 * @param {String} password - The user's password
 * @param {String} image - URL or path to user's image
 * @returns {Number} - The ID of the newly created user
 */
function addUser(userName, firstName, lastName, password, image) {
    const newId = crypto.randomUUID();

    users.push({
        id: newId,
        userName: userName,
        firstName : firstName,
        lastName : lastName,
        password: password,
        image: image
    })

    return newId
}

/**
 * Finds a user by their username.
 * @param {String} userName 
 * @returns {Object|undefined|Number} The user object, undefined if not found, or error code if input missing.
 */
function getUserByUserName(userName) {
 if (!userName) return errors.MISSING_VARS
 return users.find(x => x.userName == userName)
}

function getMetaData(userId) {
    let user = getUserById(userId)
     return {
    userId : user.id,
    userName : user.userName,
    firstName : user.firstName,
    lastName : user.lastName,
    image : user.image
 }
}

/**
 * Finds a user by their unique ID.
 * @param {Number} id 
 * @returns {Object|undefined|Number} The user object, undefined if not found, or error code if input missing.
 */
function getUserById(id) {
 if (!id) return errors.MISSING_VARS
 return users.find(x => x.id == id)
}

module.exports = {
    getUserById,
    getUserByUserName,
    addUser,
    getMetaData
}
