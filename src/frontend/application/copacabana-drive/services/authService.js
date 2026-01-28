import { jwtDecode } from "jwt-decode"
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = "user_auth_token";
let memoryToken = null

const authService = {
    setToken: async (token) => {
        memoryToken = token;
        try {
            await SecureStore.setItemAsync(TOKEN_KEY, token);
        } catch (err) {
            console.error("Failed to save token:", err);
        }
    },

    loadToken: async () => {
        try {
            const token = await SecureStore.getItemAsync(TOKEN_KEY);
            memoryToken = token;
            return token;
        } catch (error) {
            console.error("Error loading token:", error);
            return null;
        }
    },

    getToken: () => {
        return memoryToken;
    },

    getUserId: () => {
       if (!memoryToken) return null;
       try {
           return jwtDecode(memoryToken).id;
       } catch (err) {
           return null
       }
    },

    logout: async () => {
        memoryToken = null;
        try {
            await SecureStore.deleteItemAsync(TOKEN_KEY);
        } catch (error) {
            console.error("Error deleting token:", error);
        }
    }
}

export default authService;