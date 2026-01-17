const errors = require('./errors.js');

/**
 * Helper function to map internal error codes to HTTP status codes.
 * @param {Number} errorCode 
 * @returns {Number} HTTP Status Code
 */
function getStatusByError(errorCode) {
    switch (errorCode) {
        case errors.MISSING_VARS: return 400; // Bad Request
        case errors.USER_NOT_FOUND: return 404; // Not Found 
        case errors.FILE_NOT_FOUND: return 404; // Not Found
        case errors.PERMISSION_NOT_FOUND: return 404; // Not Found
        case errors.WRONG_PASSWORD: return 401; // Unauthorized
        case errors.NO_PERMISSION: return 403; // Forbidden
        case errors.NAME_ALREADY_TAKEN: return 409; // Conflict
        case errors.ALREADY_REGISTERED: return 409; // Conflict
        case errors.INVALID_REQUEST: return 400;
        case errors.SERVER_ERROR: return 500; // Internal Server Error
        case errors.SONS_PERMISSION_LOWER_THAN_FATHER: return 410;
        case errors.PERMISSION_ALREADY_EXSITS: 411;
        default: return 500; // Internal Server Error
    }
}

/**
 * Returns a detailed error message based on the internal error code.
 */
function getErrorMessage(errorCode) {
    switch (errorCode) {
        case errors.MISSING_VARS: return "Missing required parameters";
        case errors.USER_NOT_FOUND: return "User not found";
        case errors.FILE_NOT_FOUND: return "File not found";
        case errors.PERMISSION_NOT_FOUND: return "Permission not found";
        case errors.WRONG_PASSWORD: return "Invalid credentials";
        case errors.NO_PERMISSION: return "Permission denied";
        case errors.NAME_ALREADY_TAKEN: return "Name already exists";
        case errors.ALREADY_REGISTERED: return "User already registered";
        case errors.INVALID_REQUEST: return "Invalid request operation";
        case errors.SERVER_ERROR: return "Internal server error";
        case errors.SONS_PERMISSION_LOWER_THAN_FATHER: return "subfile can't have lower permission than father";
        case errors.PERMISSION_ALREADY_EXSITS: return "permission already exists";
        default: return "An unknown error occurred";
    }
}

/**
 * Helper to send standardized error response
 */
function sendError(res, errorCode) {
    const status = getStatusByError(errorCode);
    const message = getErrorMessage(errorCode);
    return res.status(status).json({ error: message })
}

module.exports = {
    getStatusByError,
    getErrorMessage,
    sendError
};