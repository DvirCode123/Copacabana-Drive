import React, { useState } from 'react';
import './Sidebar.css';

import PopupWindow from '../PopupWindow/PopupWindow';
import logo_color from '../../assets/logo/logo_color.png';
import logo_white from '../../assets/logo/logo_white.png';

import { SidebarContext } from '../../context/SidebarContext';

function Sidebar({ isDarkMode, toggleTheme, navigateFiles, addNewFile, addNewFolder, openAddText, currentPath }) {
    const {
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
    } = SidebarContext(addNewFolder, addNewFile);

    const handleNewTextFile = () => {
        toggleMenu();
        openAddText();
    };

    const isActive = (path) => {
        if (path === 'home') return currentPath === '0' || !isNaN(currentPath); 
        return currentPath === path;
    };

    return (
        <div className="sidebar">
            <div className="brand-container">
                <img
                    src={isDarkMode ? logo_white : logo_color}
                    alt="Copacabana"
                    className="brand-logo"
                />
                <h4 style={{ display: 'none' }}>My Drive</h4>
            </div>

            <div className="new-btn-wrapper">
                <button className="btn btn-new" onClick={toggleMenu}>
                    <i className="bi bi-plus-lg me-2"></i> New
                </button>

                {isMenuOpen && (
                    <div className="new-menu-dropdown">
                        <button onClick={openFolderModal}>
                            <i className="bi bi-folder-plus new-menu-icon"></i> New Folder
                        </button>
                        <button onClick={handleNewTextFile}>
                            <i className="bi bi-file-earmark-plus new-menu-icon"></i> New Text File
                        </button>

                        <hr className="dropdown-divider" />

                        <button onClick={() => { addNewFile(); toggleMenu(); }}>
                            <i className="bi bi-upload new-menu-icon"></i> Upload File
                        </button>
                    </div>
                )}
            </div>

            <nav className="nav-container nav flex-column">
                <button className={`nav-link ${isActive('home') ? 'active' : ''}`} onClick={() => handleNavigation('home', navigateFiles)}>
                    <i className="bi bi-house-door-fill"></i> Home
                </button>

                <button className={`nav-link ${isActive('recent') ? 'active' : ''}`} onClick={() => handleNavigation('recent', navigateFiles)}>
                    <i className="bi bi-clock-history"></i> Recent
                </button>

                <button className={`nav-link ${isActive('starred') ? 'active' : ''}`} onClick={() => handleNavigation('starred', navigateFiles)}>
                    <i className="bi bi-star"></i> Starred
                </button>

                <button className={`nav-link ${isActive('trash') ? 'active' : ''}`} onClick={() => handleNavigation('trash', navigateFiles)}>
                    <i className="bi bi-trash"></i> Trash
                </button>

                <hr style={{ margin: '10px 0', borderColor: 'var(--border-color)' }} />

                <button className={`nav-link ${isActive('shared') ? 'active' : ''}`} onClick={() => handleNavigation('shared', navigateFiles)}>
                    <i className="bi bi-people"></i> Shared with me
                </button>
            </nav>

            <div className="theme-toggle-container mt-auto">
                <button onClick={toggleTheme} className="btn btn-sm btn-outline-secondary w-100">
                    {isDarkMode ?
                        <span><i className="bi bi-sun-fill me-2"></i> Light Mode</span> :
                        <span><i className="bi bi-moon-fill me-2"></i> Dark Mode</span>
                    }
                </button>
            </div>

            <PopupWindow isOpen={isFolderModalOpen} title="New Folder" confirmText="Create" onCancel={closeFolderModal} onConfirm={handleCreateFolder}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Untitled folder"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                />
            </PopupWindow>
        </div>
    );
}

export default Sidebar;