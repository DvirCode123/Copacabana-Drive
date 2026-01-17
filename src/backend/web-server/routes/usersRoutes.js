const express = require('express');
const auth = require('../controllers/authenticator.js')
const router = express.Router();
const authController = require('../controllers/usersController.js');

router.route('/tokens')
    .post(authController.login); // POST /api/tokens

router.route('/users')
    .post(authController.signup); // POST /api/users

router.route('/users/:id')
    .all(auth.isLoggedIn)
    .get(authController.getUser); // GET /api/users/:id

router.route('/users/search/:userName')
    .get(authController.getUserByUserName);

module.exports = router;