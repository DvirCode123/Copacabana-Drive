import { jwtDecode } from "jwt-decode";

const STORAGE_KEY = "app_token";

const authService = {
    
  setToken: (token) => {
    localStorage.setItem(STORAGE_KEY, token);
  },

  getToken: () => {
    return localStorage.getItem(STORAGE_KEY);
  },

  getUserId: () => {
    const token = localStorage.getItem(STORAGE_KEY);
    if (!token) return null;
    try {
      return jwtDecode(token).id
    } catch (err) {return null}
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.href = "/login";
  }
};

export default authService;