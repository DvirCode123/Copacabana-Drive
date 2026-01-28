import apiRequest from "./api";
import authService from "./authService";

/**
 * Service for handling user-related operations such as authentication and data retrieval.
 */
export const userService = {

    /**
     * Authenticates a user against the server.
     * If successful, saves the JWT token to local storage via authService.
     * @param {string} username - The user's username (usually email).
     * @param {string} password - The user's password.
     * @returns {Promise<Object|null>} The server response (usually containing the token) or null if failed.
     */
    login: async (username, password) => {
        // Mapping the parameter 'username' to the server expected field 'userName'
        const data = {
            userName: username,
            password: password
        };
        const response = await apiRequest('/tokens', 'POST', data);

        if (response && response.token) {
            await authService.setToken(response.token);
        }

        return response;
    },

    /**
     * Registers a new user in the system.
     * @param {Object} userData - The object containing user registration details.
     * @param {string} userData.userName - The username (email).
     * @param {string} userData.password - The password.
     * @param {string} userData.firstName - The user's first name.
     * @param {string} userData.lastName - The user's last name.
     * @param {string} userData.image - The profile picture as a Base64 string.
     * @returns {Promise<any>} The API response indicating success (201) or failure.
     */
    register: async (userData) => {
        return await apiRequest('/users', 'POST', userData);
    },


    /**
     * Fetches details of a specific user by ID.
     * @param {string} id - The unique ID of the user.
     * @returns {Promise<Object>} An object containing the user's details.
     */
    getUser: async (id) => {
        return await apiRequest(`/users/${id}`, 'GET');
    },


    getUserByUserName : async(userName) => {
        return await apiRequest(`/users/search/${userName}`, 'GET')
    },

    /**
     * Retrieves the currently logged-in user's details.
     * Decodes the stored JWT to find the User ID, then fetches the full details.
     * @returns {Promise<Object|null>} The current user's object, or null if no user is logged in.
     */
    getCurrentUser: async () => {
        const userId = authService.getUserId();
        if (!userId) return null;
        return await userService.getUser(userId);
    },

    /**
     * Logs out the current user.
     * Clears the token from storage and redirects to the login page.
     */
    logout: async () => {
        await authService.logout();
    }
};

export default userService;