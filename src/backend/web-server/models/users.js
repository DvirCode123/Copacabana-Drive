const UserDataBase = require('./database/userDataBase.js')
const errors = require('../utils/errors.js');
const { get } = require('http')

/**
 * Checks if a user ID exists in the system.
 * @param {Number} id 
 * @returns {Boolean}
 */
function doesUserIdExist(id) {
    return UserDataBase.getUserById(id) != undefined
}

/**
 * Checks if a gmail address is already registered.
 * @param {String} userName
 * @returns {Boolean}
 */
function isUserNameRegistered(userName) {
    return UserDataBase.getUserByUserName(userName) != undefined
}

/**
 * Registers a new user to the system.
 * Validates inputs and checks for duplicates before adding.
 * @param {String} userName 
 * @param {String} password 
 * @param {String} image 
 * @param {string} firstName
 * @param {string} lastName
 * @returns {Number} Error code (OK, MISSING_VARS, NAME_ALREADY_TAKEN, ALREADY_REGISTERED)
 */
function signUp(userName, firstName, lastName, password, image) {
    // Validation
    if (!userName || !password|| !firstName ||!lastName) {
        return errors.MISSING_VARS
    }

    else if (isUserNameRegistered(userName)) {
        return errors.ALREADY_REGISTERED
    }

    else {
        UserDataBase.addUser(userName, firstName, lastName, password, image)
    }

    return errors.OK
}

/**
 * Authenticates a user using gmail and password.
 * @param {String} userName
 * @param {String} password 
 * @returns {Number} Error code (OK, MISSING_VARS, USER_NOT_FOUND, WRONG_PASSWORD)
 */
function signInWithUserName(userName, password) {
    if (!userName || !password) {
        return {status : errors.MISSING_VARS}
    }
    
    if(!isUserNameRegistered(userName)) {
        return {status : errors.USER_NOT_FOUND}}
    
    let user = UserDataBase.getUserByUserName(userName) 
    
    if(user.password !== password) return {status : errors.WRONG_PASSWORD} 
    return {status : errors.OK, id : user.id}
}

/**
 * Retrieves a user object by ID.
 * @param {Number} id 
 * @returns {Object|Number} User object or error code
 */
function getUser(id) {
    if (!id) return errors.MISSING_VARS

    if (!doesUserIdExist(id)) return errors.USER_NOT_FOUND
    
    return UserDataBase.getMetaData(id)
} 

/**
 * Retrieves a user object by username.
 * @param {String} userName 
 * @returns {Object|Number} User object or error code
 */
function getUserByUserName(userName){
    if (!userName) return errors.MISSING_VARS

    if (!isUserNameRegistered(userName)) return errors.USER_NOT_FOUND

    return UserDataBase.getUserByUserName(userName)
}

module.exports = {
    signInWithUserName,
    doesUserIdExist,
    getUserByUserName,
    signUp,
    getUser
}
