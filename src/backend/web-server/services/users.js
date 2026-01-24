const User = require('../models/database/users');

/**
 * Create a new user in the database
 * @param {string} userName - the username of the user (email)
 * @param {string} firstName - the first name of the user
 * @param {string} lastName - the last name of the user
 * @param {string} password - the password of the user
 * @param {string} image - the image of the user
 * @returns {Promise<User>} - a promise that resolves to the created user
 */
const addUser = async (userName, firstName, lastName, password, image) => {
    const user = new User({ userName, firstName, lastName, password, image });
    await user.save();
    return user._id;
}

/**
 * Retrieve a user from the database by its username
 * @param {string} userName - the username of the user (email)
 * @returns {Promise<User|undefined>} - a promise that resolves to the user or null if not found
 */
const getUserByUserName = async (userName) => {
    if (!userName) return undefined;

    const user = await User.findOne({ userName: userName });

    if (!user) return undefined;

    return user;
}

/**
 * Retrieve a user from the database by its id
 * @param {string} id - the id of the user
 * @returns {Promise<User|undefined>} - a promise that resolves to the user or null if not found
 */
const getUserByID = async (id) => {
    if (!id) return undefined;

    try {
        return await User.findById(id);
    } catch (error) {
        return undefined;
    }
}

/**
 * Retrieves user metadata (id, username, first name, last name, image) from the database.
 * @param {string} id - the id of the user.
 * @returns {Promise<{userId: string, userName: string, firstName: string, lastName: string, image: string}|undefined>} - a promise that resolves to the user metadata or null if not found.
 */
const getMetaData = async (id) => {
    const user = await User.findById(id);
    if (!user) return undefined;

    return {
        id: user._id.toString(),
        userName: user.userName,
        firstName: user.firstName,
        lastName: user.lastName,
        image: user.image
    };
}

module.exports = {
    addUser,
    getUserByUserName,
    getUserByID,
    getMetaData
};
