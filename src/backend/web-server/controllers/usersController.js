const users = require('../models/users.js');
const errors = require('../utils/errors.js');
const { sendError } = require('../utils/statusMapper.js');
const jwt = require("jsonwebtoken")
const key = "killYourSelf"

/**
 * Authenticates a user and returns a JWT token.
 * * Route: POST /api/tokens
 * * Body: { userName, password }
 * @param {import('express').Request} req - the request object.
 * @param {import('express').Response} res - the response object.
 * @returns {Promise<{token: string}> | { error: string; status: number;}} - the response object, with a JWT token and user ID on success, or an error message on failure.
 */
async function login (req, res) {
    const { userName, password } = req.body;

    // Validate inputs
    if (!userName || !password) {
        return res.status(400).json({ error: "Missing username or password" }).send();
    }

    // Authenticate user
    const result = await users.signInWithUserName(userName, password);

    if (result.status !== errors.OK) {
        return sendError(res, result.status);
    }

    // generate JWT token
    const user = await users.getUserByUserName(userName);
    if (!user) return sendError(res, errors.SERVER_ERROR);
    
    const data = {id : user.id || result.id}
    const token = jwt.sign(data, key)

    return res.status(200).send({token, ...result});
}

/**
 * Register New User.
 * * Route: POST /api/users
 * * Body: { userName, password, gmail, image }
 * @param {import('express').Request} req 
 * @param {import('express').Response} res
 * @returns {Promise<void>} - send status 201 on success, or an error message on failure.
 */
async function signup(req, res) {
    const { userName, password, firstName, lastName, image } = req.body;

    if (!userName || !password || !firstName || !lastName || !image) {
        return sendError(res, errors.MISSING_VARS);
    }

    const result = await users.signUp(userName, firstName, lastName, password, image);

    if (result !== errors.OK) {
        return sendError(res, result);
    }

    res.status(201).send();
}

/**
 * Get User Details.
 * * Route: GET /api/users/:id
 * @param {import('express').Request} req 
 * @param {import('express').Response} res
 * @returns {Promise<void>} - send user details on success, or an error message on failure.
 */
async function getUser(req, res) {
    const { id } = req.params;

    const user = await users.getUser(id);

    if (user === errors.USER_NOT_FOUND) {
        return sendError(res, errors.USER_NOT_FOUND);
    }

    res.status(200).json(user);
}

/**
 * Returns a user by their username.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {Promise<*>} - send user details on success, or an error message on failure.
 */
async function getUserByUserName(req, res) {
    const { userName } = req.params;

    const user = await users.getUserByUserName(userName);

    if (user === errors.USER_NOT_FOUND) {
        return sendError(res, errors.USER_NOT_FOUND);
    }

    console.log("this is user" , user)
    res.status(200).json(user);
}

module.exports = {
    login,
    signup,
    getUser,
    getUserByUserName
};