import React, { act, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import MainContent from "../components/MainContent/MainContent";
import Toast from "../components/Toast/Toast";
import Sidebar from "../components/Sidebar/Sidebar";
import Topbar from "../components/Topbar/Topbar";
import FilePopup from "../components/FilePopup/FilePopup";
import LoadingOverlay from "../components/LoadingOverlay/LoadingOverlay"

import { NavigationContext } from '../context/NavigationContext';
import { PopupContext } from '../context/PopupContext';
import { FileSystemContext } from '../context/FileSystemContext';
import { FileActions } from '../context/FileActions';

const MainPage = () => {
    const fileInputRef = useRef(null);
    const [isDarkMode, setIsDarkMode] = React.useState(false);

    const navigate = useNavigate();
    const { folderId } = useParams();

    const toggleTheme = () => {
        setIsDarkMode(prev => !prev);
        document.body.classList.toggle('dark-mode');
    };

    const nav = NavigationContext(folderId, navigate);
    const popup = PopupContext();

    const fs = FileSystemContext(nav.path, popup.showToast, navigate);

    const actions = FileActions(nav, fs, popup);

    const onFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            actions.createFile(file);
            e.target.value = null;
        }
    };

    const triggerFilePicker = () => {
        fileInputRef.current.click();
    };

    return (
        <div className={`container-fluid vh-100 px-0 overflow-hidden ${isDarkMode ? 'dark-mode' : ''}`}>

            {popup.uploadingFileName && (
                <div className="status-indicator upload shadow-lg">
                    <div className="spinner-border spinner-border-sm text-primary me-2"></div>
                    <span>Uploading <strong>{popup.uploadingFileName}</strong>...</span>
                </div>
            )}
            {popup.downloadingFileName && (
                <div className="status-indicator download shadow-lg">
                    <div className="spinner-grow spinner-grow-sm text-success me-2" role="status"></div>
                    <span>Downloading <strong>{popup.downloadingFileName}</strong>...</span>
                </div>
            )}

            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={onFileChange}
            />

            <div className="row h-100 g-0">
                <nav className="col-md-3 col-lg-2 d-md-block sidebar-wrapper collapse h-100">
                    <Sidebar
                        isDarkMode={isDarkMode}
                        toggleTheme={toggleTheme}
                        addNewFile={triggerFilePicker}
                        addNewFolder={actions.createFolder}
                        openAddText={() => popup.setPopupType('addText')}
                        navigateFiles={nav.filterFiles}
                        currentPath={nav.path}
                    />
                </nav>

                <main className="col-md-9 ms-sm-auto col-lg-10 d-flex flex-column h-100 position-relative">
                    <Topbar onSearch={actions.handleSearch} />
                    <div className="flex-grow-1 overflow-auto position-relative">
                        <LoadingOverlay isVisible={fs.loading} />
                        <MainContent
                            // Data
                            folders={fs.folders}
                            files={fs.files}
                            path={nav.pageTitle}
                            pathHistory={nav.pathHistory}
                            isTrashView={nav.path === 'trash'}

                            // Navegaite
                            onNavigatePath={nav.navigateToBreadcrumb}
                            onEnterFolder={nav.enterFolder}

                            // UI Actions
                            onRename={popup.openRename}
                            onDelete={popup.openDelete}
                            onMove={popup.openMove}
                            onEdit={actions.handleOpenEdit}
                            onView={actions.handleOpenView}
                            onShare={actions.openShare}

                            // Logic Actions
                            onStar={actions.toggleStar}
                            onDownload={actions.handleDownload}
                            onRestore={actions.handleRestore}

                            // Filter and Sort
                            filterType={fs.filterType}
                            setFilterType={fs.setFilterType}
                            sortOption={fs.sortOption}
                            setSortOption={fs.setSortOption}
                        />
                    </div>
                </main>
            </div>

            <FilePopup popup={popup} actions={actions} />

            {popup.toast.message && (
                <Toast
                    message={popup.toast.message}
                    type={popup.toast.type}
                    onClose={() => popup.showToast('')}
                />
            )}
        </div>
    );
};

export default MainPage;