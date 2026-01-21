import authService from './authService';

//TODO add way to use the actual IP address
const API_URL = "http://192.168.1.169:8080/api"

const apiRequest = async (endpoint, method = 'GET', body = null) => {
    const token = authService.getToken();

    const headers = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
        method,
        headers,
    };

    if (body) {
        config.body = JSON.stringify(body);
    }

    try {
        const response = await fetch(`${API_URL}${endpoint}`, config);

        if (response.status === 401) {
            authService.logout();
            return null;
        }

        if (response.status === 204) return null;

        const text = await response.text();
        return text ? JSON.parse(text) : null;
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}

export default apiRequest;