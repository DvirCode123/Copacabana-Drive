const send = require('send');
const files = require('../models/files.js');
const errors = require('../utils/errors.js');
const { sendError } = require('../utils/statusMapper.js');

/**
 * Get all files for the user.
 * Route: GET /api/files
 * Header: user-id: <string>
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function getFiles(req, res) {
    const userId = req.headers['user-id'];
    if (!userId) return res.status(401).json({error: 'User not authenticated'}).send();

    const {isStarred, isTrashed, parentId, isShared} = req.query;

    let result = []
    let response;

    if (isStarred) {
        response = await files.getStarred(userId);
        if (typeof response === 'number') return sendError(res, response);
        result = response;
    }
    else if (isTrashed) {
        response = await files.getTrashed(userId);
        if (typeof response === 'number') return sendError(res, response);
        result = response;
    }
    else if (isShared) {
        const allUserFiles = await files.getUserFile(userId);
        if (typeof allUserFiles === 'number') return sendError(res, allUserFiles);
        const sharedFiles = allUserFiles.filter(x => x.hostId !== userId);

        sharedFiles.forEach(file => {
            const fileParent = file.parentId ? String(file.parentId) : "0";
            let parentNotShared = sharedFiles.find(y => y.id == fileParent) === undefined;

            if((fileParent === "0" || parentNotShared) && !file.isTrashed && file.hostId !== userId) {
                result.push(file);
            }
        });
    }else if (parentId !== undefined){
        const userFiles = await files.getUserFile(userId);
        if (typeof userFiles === 'number') return sendError(res, userFiles);
        result = userFiles.filter(x => x.parentId === parentId);
    } else {
        response = await files.getUserFile(userId);
        if (typeof response === 'number') return sendError(res, response);
        result = response;
    }

    res.status(200).json(result);
}

/**
 * Create a new file or folder.
 * Route: POST /api/files
 * Header: user-id: <string>
 * Body: { fileName, data, type, parentId }
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function createFile(req, res) {
    // Get User ID from Headers
    const host_id = req.headers['user-id'];
    if (!host_id) return res.status(401).json({ error: 'User not authenticated' }).send();

    // Extract Data from Body
    const { fileName, data, type, mimType, parentId = "0" } = req.body;

    if (!fileName || !type) {
        return res.status(400).send();
    }

    const result = await files.addFile(fileName, data, type, mimType, host_id, parentId);

    if (result.status !== errors.OK) {
        return sendError(res, result.status);
    }

    return res.status(201).set('Location', `/api/files/${result.id}`).json({ id: result.id });
}

/**
 * Get a specific file's details and content.
 * Route: GET /api/files/:id
 * Header: user-id: <string>
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function getFile(req, res) {
    const userId = req.headers['user-id'];
    const { id } = req.params;

    if (!userId) return res.status(401).json({ error: 'User not authenticated' }).send();

    const result = await files.getFile(id, userId);

    if (typeof result === 'number') {
        return sendError(res, result);
    }

    return res.status(200).json(result);
}

/**
 * Delete a file.
 * Route: DELETE /api/files/:id
 * Header: user-id: <string>
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function deleteFile(req, res) {
    const userId = req.headers['user-id'];
    const { id } = req.params;

    if (!userId) return res.status(401).json({ error: 'User not authenticated' }).send();

    const fileMeta = await files.getFile(id, userId);
    let parentId = 0;

    if (fileMeta && typeof fileMeta !== 'number') {
        parentId = fileMeta.parentId || 0;
    }

    const result = await files.deleteFile(userId, id, parentId);
    if (result !== errors.OK) {
        return sendError(res, result);
    }

    return res.status(200).send();
}

/**
 * Search for files.
 * Route: GET /api/search/:query
 * Header: user-id: <string>
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function searchFile(req, res) {
    const userId = req.headers['user-id'];
    const { content } = req.params;

    if (!userId) return res.status(401).json({ error: 'User not authenticated' }).send();

    if (!content) {
        return res.status(400).json({ error: 'Missing search content' }).send();
    }

    const result = await files.searchFile(userId, content)

    if (typeof result === 'number') {
        return sendError(res, result);
    }

    return res.status(200).json(result);
}

/**
 * Edit file (Rename or Change Content).
 * Route: PATCH /api/files/:id
 * Header: user-id: <string>
 * Body: { fileName, content, parentId }
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
async function editFile(req, res) {
    const userId = req.headers['user-id'];
    const { id } = req.params;
    const { fileName, content, parentId, starred, trashed } = req.body;

    if (!userId) return res.status(401).json({ error: 'User not authenticated' }).send();

    let result = errors.OK;

    if (fileName) {
        result = await files.changeName(id, userId, fileName);
        if (result !== errors.OK) {
            return sendError(res, result);
        }
    }

    if (content) {
        result = await files.changeContent(id, userId, content);
        if (result !== errors.OK) {
            return sendError(res, result);
        }
    }

    if (starred !== undefined) {
        if (starred === true || starred === "true") {
            result = await files.star(userId, id);
        } else {
            result = await files.unstar(userId, id);
        }
    } else if (trashed === false || trashed === "false") {
        result = await files.restore(userId, id);
    }

    if (parentId !== undefined) {
        result = await files.move(userId, id, parentId)
    }

    if (result !== errors.OK) {
        return sendError(res, result);
    } return res.status(200).send();
}




module.exports = {
    createFile,
    getFile,
    getFiles,
    deleteFile,
    searchFile,
    editFile,
}