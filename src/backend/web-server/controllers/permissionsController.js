const permissionsModel = require('../models/permissionsAdmin.js')
const errors = require('../utils/errors.js');
const { sendError } = require('../utils/statusMapper.js');

/**
 * GET Permissions for a file
 * Route: GET /api/files/:id/permissions
 * Header: user-id: <string>
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function getPermission(req,res) {
    const requesterId = req.headers['user-id'];
    const { id } = req.params;

    if (!requesterId) return res.status(401).json({ error: 'User not authenticated' }).send();

    const result = await permissionsModel.getFilePermission(id, requesterId);

    if (typeof result === 'number') {
        return sendError(res, result);
    }

    return res.status(200).json(result)
}

/**
 * Add a new permission to a file.
 * Route: POST /api/files/:id/permissions
 * Header: user-id: <requester_id>
 * Body: { userId, role }
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function addPermission(req, res) {
    const requesterId = req.headers['user-id'];
    const { id } = req.params;
    
    if (!requesterId) return res.status(401).json({ error: 'User not authenticated' }).send();
    
    // Target User & Role
    const { userId, role } = req.body;

    if (!userId || !role) {
        return sendError(res, errors.MISSING_VARS);
    }

    const result = await permissionsModel.addPermission(id, requesterId, userId, role);

    if (result !== errors.OK) {
        return sendError(res, result);
    }

    return res.status(201).send();
}

/**
 * Edit an existing permission.
 * Route: PATCH /api/files/:id/permissions/:pld
 * Header: user-id: <requester_id>
 * Body: { role }
 * Note: 'pld' in the URL represents the Target User ID.
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function editPermission(req, res) {
    const requesterId = req.headers['user-id'];
    const fileId = req.params.id;
    const targetUserId = req.params.pld;
    const { role } = req.body;

    if (!requesterId) return res.status(401).json({ error: 'User not authenticated' })
    if (!role) return sendError(res, errors.MISSING_VARS);

    const result = await permissionsModel.editPermission(fileId, requesterId, targetUserId, role);

    if (result !== errors.OK) {
        return sendError(res, result);
    }

    return res.status(200).send();
}

/**
 * Delete a permission.
 * Route: DELETE /api/files/:id/permissions/:pld
 * Header: user-id: <requester_id>
 * Note: 'pld' in the URL represents the Target User ID.
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function deletePermission(req, res) {
    const requesterId = req.headers['user-id'];
    const fileId = req.params.id;
    const targetUserId = req.params.pld;

    if (!requesterId) return res.status(401).json({ error: 'User not authenticated' }).send();

    const result = await permissionsModel.deletePermission(fileId, requesterId, targetUserId);

    if (result !== errors.OK) {
        return sendError(res, result);
    }

    return res.status(200).send();
}

module.exports = {
    getPermission,
    addPermission,
    editPermission,
    deletePermission
};
