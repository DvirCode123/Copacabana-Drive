import { useState } from "react";

/**
 * Custom hook to manage sidebar state and navigation.
 * @param onClose
 * @returns {{activeTab: string, handleNavigation: handleNavigation}}
 */
export const useSidebar = (onClose) => {
    // The active tab in the sidebar (home, files, settings)
    const [activeTab, setActiveTab] = useState('home');

    // Callback function to handle navigation between tabs
    const handleNavigation = (tabName, navigationCallback) => {
        setActiveTab(tabName);

        if (navigationCallback) {
            navigationCallback(tabName);
        }

        if (onClose) {
            onClose();
        }
    };

    return {
        activeTab,
        handleNavigation
    };
}