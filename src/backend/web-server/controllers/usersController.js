const users = require('../models/users.js');
const errors = require('../utils/errors.js');
const { sendError } = require('../utils/statusMapper.js');
const jwt = require("jsonwebtoken")
const key = "killYourSelf"

/**
 * Login User (Create Token).
 * Route: POST /api/tokens
 * Body: { userName, password }
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 * @returns {Number} the User ID upon success.
 */
function login (req, res) {
    const { userName, password } = req.body;

    if (!userName || !password) {
        return res.status(400).json({ error: "Missing username or password" }).send();
    }

    const result = users.signInWithUserName(userName, password);

    if (result.status !== errors.OK) {
        return sendError(res, result.status);
    }

    const user = users.getUserByUserName(userName);
    if (!user) return sendError(res, errors.SERVER_ERROR);
    
    const data = {id : user.id}
    const token = jwt.sign(data, key)

    return res.status(200).send({token, ...result});
}

/**
 * Register New User.
 * Route: POST /api/users
 * Body: { userName, password, gmail, image }
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
function signup(req, res) {
    const { userName, password, firstName, lastName, image } = req.body;

    if (!userName || !password || !firstName || !lastName || !image) {
        return sendError(res, errors.MISSING_VARS);
    }

    const result = users.signUp(userName, firstName, lastName, password, image);

    if (result !== errors.OK) {
        return sendError(res, result);
    }

    res.status(201).send();
}

/**
 * Get User Details.
 * Route: GET /api/users/:id
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
function getUser(req, res) {
    const { id } = req.params;

    const user = users.getUser(id);

    if (user === errors.USER_NOT_FOUND) {
        return sendError(res, errors.USER_NOT_FOUND);
    }

    res.status(200).json(user);
}


function getUserByUserName(req, res) {
    const { userName } = req.params;

    const user = users.getUserByUserName(userName);

    if (user === errors.USER_NOT_FOUND) {
        return sendError(res, errors.USER_NOT_FOUND);
    }

    res.status(200).json(user);
}

module.exports = {
    login,
    signup,
    getUser,
    getUserByUserName
};