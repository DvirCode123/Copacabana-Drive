import apiRequest from "./api";

export const permsService = {

    getFilePerms: async (id) => {
        return await apiRequest(`/files/${id}/permissions`, 'GET');
    },

    addPerm: async (id, userId, newRole) => {
        return await apiRequest(`/files/${id}/permissions`, 'POST', { userId: userId, role:newRole });
    },

    deletePerm: async (id, userId,) => {
        return await apiRequest(`/files/${id}/permissions/${userId}`, 'DELETE');
    },

    patchPerm: async (id, userId, role) => {
        return await apiRequest(`/files/${id}/permissions/${userId}`, 'PATCH', {role:role});
    }
};
