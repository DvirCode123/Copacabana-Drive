const express = require('express')
const auth = require('../controllers/authenticator.js')
console.log("Auth Object:", auth);
const router = express.Router()
const filesController = require('../controllers/filesController.js');
const permissionsController = require('../controllers/permissionsController.js');

router.route('/files')
    .all(auth.isLoggedIn)
    .get(filesController.getFiles)    // GET /api/files
    .post(filesController.createFile); // POST /api/files

router.route('/files/:id')
    .all(auth.isLoggedIn)
    .get(filesController.getFile)       // GET /api/files/:id
    .delete(filesController.deleteFile) // DELETE /api/files/:id
    .patch(filesController.editFile);   // PATCH /api/files/:id

router.route('/search/:content')
    .all(auth.isLoggedIn)
    .get(filesController.searchFile);   // GET /api/search

router.route('/files/:id/permissions')
    .all(auth.isLoggedIn)
    .get(permissionsController.getPermission) // GET /api/files/:id/permissions
    .post(permissionsController.addPermission);    // POST /api/files/:id/permissions

router.route('/files/:id/permissions/:pld')
    .all(auth.isLoggedIn)
    .patch(permissionsController.editPermission)   // PATCH /api/files/:id/permissions/:pld
    .delete(permissionsController.deletePermission); // DELETE /api/files/:id/permissions/:pld

module.exports = router