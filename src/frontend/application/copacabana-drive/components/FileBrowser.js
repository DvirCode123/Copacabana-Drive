import {View} from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {useFocusEffect, useRouter} from 'expo-router';

import MainContent from './MainContent/MainContent';
import { useTheme } from "../hooks/ThemeContext";
import {useCallback, useEffect, useMemo} from "react";
import { getStyles } from "../styles/FileBrowser.styles";

import { useNavigation } from '../hooks/useNavigation';
import { FileSystemContext } from '../hooks/FileSystemContext';
import { FileActions } from '../hooks/FileActions';
import { TopbarProvider } from "../hooks/useTopbar";
import { useTopbar } from '../hooks/useTopbar';

import FileActionModal from "./FileActionModal";
import { useFileModal } from "../hooks/useFileModal";
import { useFileViewer } from "../hooks/useFileViewer";

import AddFab from "./MainContent/AddFab";
import LoadingOverlay from "./LoadingOverlay";
import TextFileModal from "./TextFileModal";
import ImageFileModal from "./ImageFileModal";

/**
 * FileBrowser Component
 * The main container for browsing files and folders.
 * Handles layout, theme, and integrates the logic hooks.
 */
const FileBrowser = ({folderId, folderName}) => {
    // Insets for the safe area at the bottom of the screen
    const insets = useSafeAreaInsets();

    // Dark or light mode
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    // Router for navigation
    const router = useRouter();

    const nav = useNavigation(folderId)
    const fs = FileSystemContext(folderId, router); 
    const actions = FileActions(nav, fs);
    const { isVisible, modalConfig, showModal, closeModal } = useFileModal();

    const isTrashView = nav.currentFolderId === 'trash';
    const isRecentView = nav.currentFolderId === 'recent';
    const isSharedView = nav.currentFolderId === 'shared';
    const canAddFiles = !isTrashView && !isRecentView && !isSharedView;

    const viewer = useFileViewer(fs.setLoading);

    useFocusEffect(
        useCallback(() => {
            fs.fetchData();
        }, [folderId])
    );

    const openRenameModal = (item) => {
        showModal({
            type: 'input',
            title: 'Rename Item',
            defaultValue: item.fileName,
            placeholder: 'Enter new name',
            confirmText: 'Save',
            onConfirm: (newName) => actions.handleRename(item.id, newName)
        });
    };

    const openDeleteModal = (item) => {
        showModal({
            type: 'confirmation',
            title: 'Delete Item?',
            message: `Are you sure you want to delete "${item.fileName}"?`,
            confirmText: 'Delete',
            confirmColor: '#ff4444',
            onConfirm: () => actions.handleDelete(item.id)
        });
    };

    const openCreateFolderModal = () => {
        showModal({
            type: 'input',
            title: 'New Folder',
            placeholder: 'Untitled folder',
            confirmText: 'Create',
            onConfirm: (name) => actions.createFolder(name)
        });
    };

    const { searchTerm } = useTopbar();

    useEffect(() => {
        actions.handleSearch(searchTerm);
    }, [searchTerm]);

    return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
            <View style={[styles.container, { paddingBottom: insets.bottom }]}>
                <MainContent
                    loc = {folderName}
                    folders={fs.folders}
                    files={fs.files}
                    isTrashView={isTrashView}
                    onEnterFolder={nav.enterFolder}

                    filterType={fs.filterType}
                    setFilterType={fs.setFilterType}
                    sortOption={fs.sortOption}
                    setSortOption={fs.setSortOption}

                    // UI Actions
                    onRename={openRenameModal}
                    onEdit={viewer.handleOpenEdit}
                    onView={viewer.handleOpenView}
                    //onShare={actions.openShare}
                    onMove={actions.handleStartMove}

                    // Logic Actions
                    onDelete={openDeleteModal}
                    onStar={actions.toggleStar}
                    onDownload={actions.handleDownload}
                    onRestore={actions.handleRestore}
                />
            </View>

        {canAddFiles && (
            <AddFab
                onCreateFolder={openCreateFolderModal}
                onUpload={actions.createFile}
                onCreateFile={viewer.handleOpenCreate}
            />
        )}

        <FileActionModal
            isVisible={isVisible}
            config={modalConfig}
            onClose={closeModal}
        />

        <TextFileModal
            isVisible={viewer.viewMode?.startsWith('text-')}
            file={viewer.selectedFile}
            mode={viewer.viewMode === 'text-create' ? 'create' : (viewer.viewMode === 'text-edit' ? 'edit' : 'view')}
            onClose={viewer.closeViewer}
            onSave={actions.handleSaveEdit}
            onSwitchToEdit={viewer.switchToEdit}
            onCreate={actions.handleAddTextFile}
        />

        <ImageFileModal
            isVisible={viewer.viewMode === 'image'}
            file={viewer.selectedFile}
            onClose={viewer.closeViewer}
        />

        <LoadingOverlay isVisible={fs.loading} />

    </View>
    )
};

export default FileBrowser;