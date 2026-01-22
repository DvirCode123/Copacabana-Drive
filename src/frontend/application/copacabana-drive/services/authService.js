import { jwtDecode } from "jwt-decode"

//TODO save in real memory
let memoryToken = null;

const authService = {
    setToken: (token) => {
        memoryToken = token;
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

    logout: () => {
        memoryToken = null;
    }
}

export default authService;