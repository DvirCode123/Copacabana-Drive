import React, { useState, createContext, useEffect, useContext } from 'react';
import { useRouter } from "expo-router";
import userService from "../services/userService";

const TopbarContext = createContext({
    searchTerm : '',
    handleSearchChange : () => {},
});

export const useTopbar = () => useContext(TopbarContext);

export const TopbarProvider = ({children, onSearch}) => {
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');

    const [userName, setUserName] = useState('');
    const [profilePicture, setProfilePicture] = useState(null);
    const [showLogout, setShowLogout] = useState(false);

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

    const handleLogout = () => {
        userService.logout();
    }

    const handleSearchChange = (text) => {
        setSearchTerm(text);

        if (onSearch) {
            onSearch(text);
        }
    }

    const onLogoutClick = () => {
        setShowLogout(true);
    }

    const onCloseLogout = () => {
        setShowLogout(false);
    }

    const confirmLogout = () => {
        handleLogout();
        onCloseLogout();
        router.replace('/login');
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