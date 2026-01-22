import React, { createContext, useState, useEffect } from 'react';
import userService from '../services/userService';

export const TopbarContext = createContext({});
export const TopbarProvider = ({ children, onSearch }) => {
  const [userName, setUserName] = useState("Guest");
  const [profilePic, setProfilePic] = useState(null);
  const [showLogoutWindow, setShowLogoutWindow] = useState(false);


  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = await userService.getCurrentUser();
        if (user) {
          setUserName(`${user.firstName} ${user.lastName}`);
          if (user.image) setProfilePic(user.image);
        }
      } catch (error) {
        console.error("Failed to fetch user data", error);
      }
    };

    fetchUserData();
  }, []);

  //logout function
  const handleLogout = () => {
    userService.logout();
  };

  //handle search input change
  const handleSearchChange = (text) => {
    if (onSearch) onSearch(text);
  };

  //for logout popup
  const onLogoutClick = () => setShowLogoutWindow(true);
  const closeLogoutWindow = () => setShowLogoutWindow(false);
  const confirmLogout = () => {
    handleLogout();
    closeLogoutWindow();
  };

  return (
    <TopbarContext.Provider
      value={{
        userName,
        profilePic,
        showLogoutWindow,
        handleSearchChange,
        onLogoutClick,
        closeLogoutWindow,
        confirmLogout,
      }}
    >
      {children}
    </TopbarContext.Provider>
  );
};
