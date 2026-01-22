import { useState } from 'react';

export const SidebarContext = (addNewFolder, addNewFile) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [activeTab, setActiveTab] = useState('home');

  // toggle the "+ New" dropdown
  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev);
  };

  // open "New Folder" popup
  const openFolderModal = () => {
    setIsMenuOpen(false);
    setIsFolderModalOpen(true);
  };

  // Close folder popup
  const closeFolderModal = () => {
    setIsFolderModalOpen(false);
    setNewFolderName('');
  };

  // Create a new folder
  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;

    addNewFolder(newFolderName.trim());
    closeFolderModal();
  };

  // new file
  const handleCreateFile = () => {
    addNewFile();
    setIsMenuOpen(false);
  };

  // sidebar navigation
  const handleNavigation = (tabName, navigateCallback) => {
    setActiveTab(tabName);
    if (navigateCallback) {
      navigateCallback(tabName);
    }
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
    handleNavigation,
  };
};
