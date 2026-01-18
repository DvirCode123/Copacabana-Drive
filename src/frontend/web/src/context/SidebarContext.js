import { useState } from 'react';

export const SidebarContext = (addNewFolder, addNewFile) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
    const [newFolderName, setNewFolderName] = useState('');
    const [activeTab, setActiveTab] = useState('home');

    const toggleMenu = () => setIsMenuOpen(prev => !prev);

    const openFolderModal = () => {
        setIsMenuOpen(false); 
        setIsFolderModalOpen(true); 
    };

    const closeFolderModal = () => {
        setIsFolderModalOpen(false);
        setNewFolderName('');
    };

    const handleCreateFolder = () => {
        if (!newFolderName.trim()) return;
        
        addNewFolder(newFolderName);
        closeFolderModal();
    };

    const handleCreateFile = () => {
        addNewFile();
        setIsMenuOpen(false);
    }

    const handleNavigation = (tabName, navigateCallback) => {
        setActiveTab(tabName);
        navigateCallback(tabName);
    };

    return {
        isMenuOpen,
        toggleMenu,
        isFolderModalOpen,
        openFolderModal,
        closeFolderModal,
        newFolderName,
        setNewFolderName,
        handleCreateFolder,
        handleCreateFile,
        activeTab,
        handleNavigation
    };
}

