import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { Platform } from 'react-native';

import { useToast } from '../hooks/ToastContext';

import { fileService } from '../services/fileService';
import { permsService } from "../services/permService";
import { userService } from '../services/userService';
import {useState} from "react";
import {useRouter} from "expo-router";

/**
 * Manage all file-related actions (CRUD, permissions, etc.).
 * @param {*} nav - Navigation context
 * @param {*} fs  - FileSystem context
 * @returns
 */
export const FileActions = (nav, fs) => {
    // Destructure necessary values and functions from other hooks
    const { currentFolderId, setHeaderTitle } = nav;
    const { fetchData, setFiles, setFolders, setLoading } = fs;

    const { showToast } = useToast();

    const router = useRouter();

    /**
     * Renames a file or folder.
     */
    const handleRename = async (id, newName) => {
        setLoading(true);
        if (!id || !newName.trim()) return;

        try {
            let ans = await fileService.renameFile(id, newName);
            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }
            showToast("Renamed successfully!", 'success');
            fetchData();
        } catch (error) {
            showToast("Rename failed", 'error');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Deletes a file or folder (moves to trash).
     */
    const handleDelete = async (id) => {
        setLoading(true)
        if (!id) return;

        try {
            let ans = await fileService.deleteFile(id);
            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }
            showToast("Deleted successfully!", 'success');
            fetchData();
        } catch (error) {
            showToast("Delete failed", 'error');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Creates a new folder in the current path.
     */
    const createFolder = async (folderName) => {
        setLoading(true)
        if (!folderName || !folderName.trim()) return;

        const targetPath = ['recent', 'starred', 'trash', 'shared'].includes(currentFolderId) ? "0" : currentFolderId;

        try {
            let ans = await fileService.createFolder(folderName, targetPath);
            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }
            showToast(`Folder "${folderName}" created!`, 'success');
            fetchData();
        } catch (error) {
            showToast("Failed to create folder", 'error');
        } finally {
            setLoading(false)
        }
    };


    /**
     * Read file as base64 string for uploading to the server.s
     * @param uri
     * @returns {Promise<string>}
     */
    const readFileAsBase64 = async (uri) => {
        try {
            const base64 = await FileSystem.readAsStringAsync(uri, {
                encoding: 'base64',
            });
            return base64;
        } catch (error) {
            showToast("Failed to read file", 'error');
            throw error;
        }
    };

    /**
     * Uploads a file to the current path.
     */
    const createFile = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: "*/*",
                copyToCacheDirectory: true,
                multiple: false
            });

            if (result.canceled) return;

            setLoading(true);
            const file = result.assets[0];

            if (!file.uri) {
                console.error("File URI is missing");
                setLoading(false);
                return;
            }

            const targetPath = ['recent', 'starred', 'trash', 'shared'].includes(currentFolderId) ? "0" : currentFolderId;

            const base64Content = await readFileAsBase64(file.uri);

            const mimeType = file.mimeType || 'application/octet-stream';
            const fileDataUrl = `data:${mimeType};base64,${base64Content}`;

            let ans = await fileService.uploadFile(
                file.name,
                fileDataUrl,
                mimeType,
                targetPath
            );

            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }

            showToast(`File "${file.name}" uploaded!`, 'success');
            fetchData();
        } catch (error) {
            showToast("Failed to upload file", 'error');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Moves a file/folder to a new parent folder.
     */
    const handleMove = async (fileToMoveId, targetFolderId, onSuccess) => {
        setLoading(true)
         if (!fileToMoveId || !targetFolderId) {
             showToast("Invalid parameters", 'error');
             return;
         }
         try {
            let ans = await fileService.moveItem(fileToMoveId, targetFolderId);
            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }
            showToast("Moved successfully!", 'success');

            if (onSuccess) {
                onSuccess();
            } else {
                router.replace('/');
            }
         } catch (error) {
            showToast("Move failed", 'error');
         } finally {
            setLoading(false)
         }
    };

    /**
     * Toggles the 'starred' status of an item.
     */
    const toggleStar = async (item) => {
        setLoading(true)
        if (!item) return;
        try {
            const userId = (await userService.getCurrentUser()).id
            let ans = await fileService.toggleStar(item.id, item.starred.includes(userId));
            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }
            showToast(item.starred.includes(userId) ? "Removed from stars" : "Added to stars", 'success');
            fetchData();
        } catch (error) {
            showToast("Star failed", 'error');
        } finally {
            setLoading(false)
        }
    };

    /**
     * Handles file download.
     * Supports both direct download links and Base64 content.
     */
    const handleDownload = async (file) => {
        setLoading(true)
        if (!file) return;
        setDownloadingFileName(file.fileName);
        try {
            const fullFileData = await fileService.getFile(file.id);
            if (!fullFileData || !fullFileData.content) throw new Error("File data missing");

            const link = document.createElement('a');
            link.download = fullFileData.fileName;

            if (fullFileData.mimType === 'txt' || !fullFileData.content.startsWith('data:')) {
                 const blob = new Blob([fullFileData.content], { type: 'text/plain' });
                 link.href = window.URL.createObjectURL(blob);
            } else {
                 link.href = fullFileData.content;
            }

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            if (link.href.startsWith('blob:')) {
                window.URL.revokeObjectURL(link.href);
            }

            console.log("Download started");
        } catch (error) {
            console.error("Download failed:", error);
            console.log("Download failed");
        } finally {
            setDownloadingFileName(null);
            setLoading(false)
        }
    };

    /**
     * Restores a file from the trash.
     */
    const handleRestore = async (id) => {
        setLoading(true)
        try {
            let ans = await fileService.restoreFile(id);
            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }
            showToast("Restored successfully!", 'success');
            fetchData();
        } catch (error) {
            showToast("Restore failed", 'error');
        } finally {
            setLoading(false)
        }
    };

    /**
     * Creates a new text file directly.
     */
    const handleAddTextFile = async (fileName, content) => {
        setLoading(true)
        try {
            const targetPath = ['recent', 'starred', 'trash', 'shared'].includes(currentFolderId) ? "0" : currentFolderId;
            let ans = await fileService.uploadFile(fileName, content, "txt", targetPath);
            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }
            showToast(`File "${fileName}" created!`, 'success');
            fetchData();
        } catch (error) {
            showToast("Failed to create file", 'error');
        } finally {
            setLoading(false)
        }
    };

    /**
     * Saves changes to an existing text file.
     */
    const handleSaveEdit = async (fileId, newContent) => {
        setLoading(true)
        try {
            let ans = await fileService.editFile(fileId, newContent);
            if (ans && ans.error) {
                showToast(ans.error, 'error');
                return;
            }
            showToast("Saved successfully!", 'success');
            fetchData();
        } catch (error) {
            showToast("Save failed", 'error');
        } finally {
            setLoading(false)
        }
    };

    /**
     * Performs a search and updates the file list.
     */
    const handleSearch = async (query) => {
        setLoading(true)
        if (!query.trim()) {
            fetchData();
            return;
        }
        try {
            const result = await fileService.search(query);
            if (result && result.error) {
                showToast(result.error, 'error');
                return;
            }
            if (Array.isArray(result)) {
                setFiles(result.filter(item => item.type === 'file'));
                setFolders(result.filter(item => item.type === 'folder'));
            } else {
                setFiles([]);
                setFolders([]);
            }
            setHeaderTitle(`Search results for "${query}"`);
            setPathHistory([{ id: 'search', name: 'Search Results' }]);
        } catch (error) {
            showToast("Search failed", 'error');
        } finally {
            setLoading(false)
        }
    };

    /**
     * Opens the share dialog and loads existing permissions.
     */
    const openShare = async (file) => {
        setLoading(true)
        setSelectedFile(file);

        try {
            let perms = await permsService.getFilePerms(file.id);
            if (perms && perms.error) {
                showToast(perms.error, 'error');
                setSharedUsers([]);
                return;
            }

            perms = perms.sort((a, b) => (a.role === 'OWNER' ? -1 : 1));

            let users = [];
            for (let i = 0; i < perms.length; i++) {
                const userData = await userService.getUser(perms[i].userId);
                users.push({ ...userData, permission: perms[i].role });
            }
            setSharedUsers(users);
        } catch (error) {
            console.error(error);
            console.log("Could not load shared users");
        } finally {
            setLoading(false)
        }
    };

    /**
     * Adds a new user to the shared list.
     */
    const handleShare = async (userName) => {
        setLoading(true)
        if (!userName.trim()) return;
        try {
            let user = await userService.getUserByUserName(userName);
            if (user && user.error) {
                console.log(user.error);
                return;
            }
            let add = await permsService.addPerm(selectedFile.id, user.id, "EDITOR");
            if (add && add.error) {
                console.log(add.error);
                return;
            }
            console.log(`Shared with ${userName}`);
            openShare(selectedFile);
        } catch (error) {
            console.log("Sharing failed");
        } finally {
            setLoading(false)
        }
    };

    /**
     * Updates permission level for a user.
     */
    const handleUpdatePermission = async (userId, newPermission) => {
        setLoading(true)
        try {
            let res = await permsService.patchPerm(selectedFile.id, userId, newPermission);
            if (res && res.error) {
                console.log(res.error);
                return;
            }
            console.log("Permission updated");
            setSharedUsers(prev => prev.map(user =>
                user.id === userId ? { ...user, permission: newPermission } : user
            ));
        } catch (error) {
            console.log("Update failed");
        } finally {
            setLoading(false)
        }
    };

    /**
     * Removes a user from the shared list.
     */
    const handleDeletePermission = async (userId) => {
        setLoading(true)
        try {
            let res = await permsService.deletePerm(selectedFile.id, userId);
            if (res && res.error) {
                showToast(res.error, 'error');
                return;
            }
            console.log("Permission deleted");
            setSharedUsers(prev => prev.filter(user => user.id !== userId));
        } catch (error) {
            console.log("Action failed");
        } finally {
            setLoading(false)
        }
    };

    const handleOpenEdit = async (file) => {
        setLoading(true)
        if (!file) return;
        try {
            const fullFile = await fileService.getFile(file.id);
            if (!fullFile) throw new Error("File not found");
            setSelectedFile(fullFile);
        } catch (error) {
            showToast("Failed to load file content", 'error');
        } finally {
            setLoading(false)
        }
    };

    const isImage = (type) => {
        if (!type) return false;
        const lowerType = type.toLowerCase();

        const supportedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
        if (supportedExtensions.includes(lowerType)) return true;

        if (lowerType.startsWith('image/')) return true;

        return false;
    };

    const handleStartMove = (file) => {
        router.push({
            pathname: "/move",
            params: {
                movingFileId: file.id,
                movingFileName: file.fileName,
                movingFileParentId: currentFolderId
            }
        });
    };


    return {
        createFile,
        createFolder,
        handleRename,
        handleDelete,
        handleMove,
        toggleStar,
        handleDownload,
        handleRestore,
        handleAddTextFile,
        handleSaveEdit,
        handleSearch,
        openShare,
        handleShare,
        handleUpdatePermission,
        handleDeletePermission,
        handleOpenEdit,
        handleStartMove,
    };
};