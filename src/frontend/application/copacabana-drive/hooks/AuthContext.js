import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [token, setTokenState] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadStoredToken = async () => {
            const storedToken = await authService.loadToken();
            if (storedToken) {
                setTokenState(storedToken);
            }
            setIsLoading(false);
        };
        loadStoredToken();
    }, []);

    const signIn = async (newToken) => {
        await authService.setToken(newToken);
        setTokenState(newToken);
    };

    const signOut = async () => {
        await authService.logout();
        setTokenState(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                isLoading,
                signIn,
                signOut,
                isAuthenticated: !!token,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};