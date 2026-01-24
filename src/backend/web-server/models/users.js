const UserDataBase = require('../services/users')
const errors = require('../utils/errors.js');

/**
 * Checks if a user ID exists in the system.
 * @param {Number} id 
 * @returns {Promise<Boolean> | Boolean} - true if the user exists, false otherwise.
 */
async function doesUserIdExist(id) {
    const user = await UserDataBase.getUserByID(id);
    return user !== undefined;
}

/**
 * Checks if a gmail address is already registered.
 * @param {String} userName
 * @returns {Promise<Boolean> | Boolean} - true if the user exists, false otherwise. { status: errors.USER_NOT_FOUND}
 */
async function isUserNameRegistered(userName) {
    const user = await UserDataBase.getUserByUserName(userName);
    return user !== undefined;
}

/**
 * Registers a new user to the system.
 * Validates inputs and checks for duplicates before adding.
 * @param {String} userName - user's email address'
 * @param {String} password - user's password'
 * @param {String} image - user's profile picture as a Base64 string'
 * @param {string} firstName - user's first name'
 * @param {string} lastName - user's last name'
 * @returns {Promise<number>} Error code (OK, MISSING_VARS, NAME_ALREADY_TAKEN, ALREADY_REGISTERED)
 */
async function signUp(userName, firstName, lastName, password, image) {
    if (!userName || !password || !firstName || !lastName) {
        return errors.MISSING_VARS;
    }

    if (await isUserNameRegistered(userName)) {
        return errors.ALREADY_REGISTERED;
    }

    await UserDataBase.addUser(userName, firstName, lastName, password, image);
    return errors.OK;
}

/**
 * Authenticates a user using gmail and password.
 * @param {String} userName
 * @param {String} password 
 * @returns {Promise<{status: number, id?: string}>} Error code (OK, MISSING_VARS, USER_NOT_FOUND, WRONG_PASSWORD)
 */
async function signInWithUserName(userName, password) {
    if (!userName || !password) {
        return { status: errors.MISSING_VARS };
    }

    const user = await UserDataBase.getUserByUserName(userName);
    console.log("user:(***********************", user);
    if (!user) {
        return { status: errors.USER_NOT_FOUND };
    }

    if (user.password !== password) {
        return { status: errors.WRONG_PASSWORD };
    }

    return { status: errors.OK, id: user._id.toString() };
}

/**
 * Retrieves a user object by ID.
 * @param {Number} id 
 * @returns {Promise<Object|number>} User object or error code
 */
async function getUser(id) {
    if (!id) return errors.MISSING_VARS

    if (!( await doesUserIdExist(id))) return errors.USER_NOT_FOUND
    
    return await UserDataBase.getMetaData(id)
} 

/**
 * Retrieves a user object by username.
 * @param {String} userName 
 * @returns {Promise<Object|number>} User object or error code
 */
async function getUserByUserName(userName) {
    if (!userName) return errors.MISSING_VARS;
    const user = await UserDataBase.getUserByUserName(userName);
    if (!user) return errors.USER_NOT_FOUND;
    const metaData = await UserDataBase.getMetaData(user._id);
    if (!metaData) return errors.USER_NOT_FOUND;
    return metaData;
}

module.exports = {
    signInWithUserName,
    getUserByUserName,
    signUp,
    getUser
}
