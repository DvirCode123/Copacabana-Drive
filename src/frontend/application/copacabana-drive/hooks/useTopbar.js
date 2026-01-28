import React, { useState, createContext, useEffect, useContext } from 'react';
import { useRouter } from "expo-router";
import { useAuth } from "./AuthContext";
import userService from "../services/userService";

/**
 * Context provider for the topbar component.
 * @type {React.Context<{searchTerm: string, handleSearchChange: function()}>}
 */
const TopbarContext = createContext({
    // The term to search for.
    searchTerm : '',
    handleSearchChange : () => {},
    
});

// Custom hook to access the context provider values.
export const useTopbar = () => useContext(TopbarContext);

// Context provider component.
export const TopbarProvider = ({children, onSearch}) => {
    // Router instance for page navigation.
    const router = useRouter();
    const { signOut } = useAuth();

    // State for storing the search term.
    const [searchTerm, setSearchTerm] = useState('');

    // State for storing user data.
    const [userName, setUserName] = useState('');
    const [profilePicture, setProfilePicture] = useState(null);
    const [showLogout, setShowLogout] = useState(false);

    // Fetch user data on component mount.
    useEffect(() => {
        const fetchUserInfo = async () => {
            try {
                const user = await userService.getCurrentUser();
                if (user) {
                    setUserName(`${user.firstName} ${user.lastName}`);
                    if (user.image) {
                        setProfilePicture(user.image);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        }

        fetchUserInfo();
    }, [])

    // logout function
    const handleLogout = async () => {
        await userService.logout();
    }

    // function to handle search input change
    const handleSearchChange = (text) => {
        setSearchTerm(text);

        if (onSearch) {
            onSearch(text);
        }
    }

    // function to handle logout click
    const onLogoutClick = () => {
        setShowLogout(true);
    }

    // function to close logout confirmation window
    const onCloseLogout = () => {
        setShowLogout(false);
    }

    // function to confirm logout action and redirect to login page
    const confirmLogout = async () => {
        await signOut();
        onCloseLogout();
    }

    return (
        <TopbarContext.Provider
            value = {{
                userName,
                profilePicture,
                showLogout,
                searchTerm,
                handleSearchChange,
                onLogoutClick,
                onCloseLogout,
                confirmLogout
            }}
        >
            {children}
        </TopbarContext.Provider>
    )
}