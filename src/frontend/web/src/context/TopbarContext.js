import { useState, useEffect } from 'react';
import userService from '../services/userService';

/**
 * Custom hook to manage the logic and state of the Topbar component.
 * Handles fetching user data, managing logout state, and search input.
 *
 * @param {Function} onSearch - Callback function triggered when the search input changes.
 * @returns {Object} An object containing state variables and handler functions.
 */
export const TopbarContext = (onSearch) => {
    // State for holding the user's display name
    const [userName, setUserName] = useState("Guest");

    // State for holding the user's profile picture (Base64 string)
    const [profilePic, setProfilePic] = useState(null);

    // State for toggling the logout confirmation window
    const [showLogoutWindow, setShowLogoutWindow] = useState(false);

    /**
     * Effect to fetch current user data on component mount.
     * Retrieves user details from the server and updates state.
     */
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                // Get the current user
                const user = await userService.getCurrentUser();
                
                if (user) {
                    // Add the first name to last name
                    const fullName = `${user.firstName} ${user.lastName}`;
                    setUserName(fullName);
                    
                    // Show to picture (from base64 url)
                    if (user.image) {
                        setProfilePic(user.image);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch user data", error);
            }
        };

        fetchUserData();
    }, []);

    /**
     * Performs the actual logout operation via the userService.
     */
    const handleLogout = () => {
        userService.logout();
    };

    /**
     * Handles changes in the search input field.
     * @param {Event} e - The input change event.
     */
    const handleSearchChange = (e) => {
        if (onSearch) {
            onSearch(e.target.value);
        }
    };

    /**
     * Opens the logout confirmation window.
     */
    const onLogoutClick = () => {
        setShowLogoutWindow(true);
    };

    /**
     * Closes the logout confirmation window.
     */
    const closeLogoutWindow = () => {
        setShowLogoutWindow(false);
    };

    /**
     * Confirms the logout action, performs logout, and closes the window.
     */
    const confirmLogout = () => {
        handleLogout();
        closeLogoutWindow();
    };


    return {
        userName,
        profilePic,
        showLogoutWindow,
        handleLogout,
        handleSearchChange,
        onLogoutClick,
        closeLogoutWindow,
        confirmLogout
    };
}

