import apiRequest from "./api";

export const fileService = {
    getAllFiles: async (path = '0') => {
        let query = `parentId=${path}`;
        if (path === 'starred') query = 'isStarred=true';
        else if (path === 'trash') query = 'isTrashed=true';
        else if (path === 'shared') query = `isShared=true`;
        return await apiRequest(`/files?${query}`, 'GET');
    },

    getFilesForRecent: async() => {
        return await apiRequest('/files', 'GET');
    },

    renameFile: async (id, newName) => {
        return await apiRequest(`/files/${id}`, 'PATCH', { fileName: newName });
    },

    deleteFile: async (id) => {
        return await apiRequest(`/files/${id}`, 'DELETE');
    },

    toggleStar: async (id, isStarred) => {
        return await apiRequest(`/files/${id}`, 'PATCH', { starred: !isStarred });
    },

    createFolder : async (name, path) => {
        return await apiRequest('/files', 'POST', {fileName : name, type : "folder", parentId: path})
    },

    uploadFile: async (name, data, mimType, parentId) => {
        return await apiRequest('/files', 'POST', {
            fileName: name,
            data: data,
            type: "file",
            mimType: mimType,
            parentId: parentId
        });
    },

    search: async(query) => {
        return await apiRequest(`/search/${query}`, 'GET')
    },

    getFile: async (id) => {
        return await apiRequest(`/files/${id}`, 'GET');
    },

    restoreFile: async(id) => {
        return await apiRequest(`/files/${id}`, 'PATCH', { trashed: false });
    },

    moveItem: async (id, targetParentId) => {
        return await apiRequest(`/files/${id}`, 'PATCH', { parentId: targetParentId });
    },

    editFile: async(id, newContent) => {
        return await apiRequest(`/files/${id}`, 'PATCH', { content: newContent });
    }
};