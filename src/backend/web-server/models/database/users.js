const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * Mongoose Schema for the User model.
 * Defines the structure of the user document in MongoDB.
 * @typedef {import('mongoose').Document} User
 * @property {string} userName - The user's username (usually email).
 * @property {string} firstName - The user's first name.
 * @property {string} lastName - The user's last name.
 * @property {string} image - The user's profile picture as a Base64 string.
 * @property {string} password - The user's password.
 * @returns {User} - The created User document.
 */
const User = new Schema({
    userName: {
        type: String,
        unique: true,
        required: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('User', User);