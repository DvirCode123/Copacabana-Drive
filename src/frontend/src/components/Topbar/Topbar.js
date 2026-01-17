import React, { useState } from 'react';
import './Topbar.css';
import { TopbarContext } from '../../context/TopbarContext';
import PopupWindow from '../PopupWindow/PopupWindow';

/**
 * Topbar Component.
 * Renders the top navigation bar containing the search input, user profile info, and logout button.
 * @param {Object} props - Component props.
 * @param {Function} props.onSearch - Function to handle search queries from the parent component.
 * @returns {JSX.Element} The rendered Topbar component.
 */
function Topbar({ onSearch }) {
    // Extract state and handlers from the context
    const {
        userName,
        profilePic,
        showLogoutWindow,
        handleSearchChange,
        onLogoutClick,
        closeLogoutWindow,
        confirmLogout
    } = TopbarContext(onSearch);

    return (
        <div className="topbar-wrapper d-flex align-items-center justify-content-between">

            {/* Search Section */}
            <div className="flex-grow-1 d-flex justify-content-center">
                <div className="pill-container search-wrapper" style={{ width: '100%', maxWidth: '600px' }}>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search"
                        onChange={handleSearchChange}
                    />
                    <i className="bi bi-search search-icon"></i>
                </div>
            </div>

            {/* User Profile & Logout Section */}
            <div className="d-flex align-items-center gap-3 ms-4">

                {/* Profile Pill */}
                <div className="pill-container profile-pill">
                    <span className="user-name">{userName}</span>
                    <img
                        src={profilePic}
                        alt="User"
                        className="profile-img"
                    />
                </div>

                {/* Logout Button */}
                <button className="logout-btn" onClick={onLogoutClick}>
                    <i className="bi bi-box-arrow-right me-1"></i> Logout
                </button>
            </div>

            {/* Logout Confirmation Window */}
            <PopupWindow isOpen={showLogoutWindow} title="Confirm Logout" confirmText="Logout" onCancel={closeLogoutWindow} onConfirm={confirmLogout}>
                <p>Are you sure you want to log out?</p>
            </PopupWindow>

        </div>
    );
}

export default Topbar;