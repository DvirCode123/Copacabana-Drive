import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fileService } from '../services/fileService';
import { permsService } from "../services/permsService"
import userService from '../services/userService';

/**
 * Custom Hook for managing File System state and logic.
 * Handles fetching files, folder navigation, creating/renaming/deleting items,
 * and managing UI states like popups and toasts.
 */
export const FileContext = () => {
    const { folderId } = useParams();
    const navigate = useNavigate();

    // State
    const [folders, setFolders] = useState([]);
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [path, setPath] = useState(folderId || "0");
    const [sharedUsers, setSharedUsers] = useState([]);
    const [uploadingFileName, setUploadingFileName] = useState(null);
    const [downloadingFileName, setDownloadingFileName] = useState(null);

    // Popup & Selection State
    const [popupType, setPopupType] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [tempName, setTempName] = useState("");

    // Notification State
    const [toast, setToast] = useState({ message: '', type: '' });

    /**
     * Helper to show toast messages.
     * @param {string} msg - The message to display.
     * @param {string} type - 'success' or 'error'.
     */
    const showToast = (msg, type = 'success') => {
        setToast({ message: msg, type });
    };

    /**
     * Fetches file system data from the server.
     * Redirects to login if authentication fails or data is invalid.
     */
    const fetchData = useCallback(async () => {
        try {
            let filesData;
            if (path === 'recent') {
                filesData = await fileService.getFilesForRecent();
            } else {
                filesData = await fileService.getAllFiles(path);
            }

            const userData = await userService.getCurrentUser();

            if (!filesData || !userData || userData.error) {
                userService.logout();
                return;
            }

            let processedFiles = [];
            let processedFolders = [];

            const items = Array.isArray(filesData) ? filesData : (filesData.files || []);

            if (path === 'recent') {
                processedFiles = items.filter(item => item.type === 'file' && !item.trashed);

                processedFiles.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));

                processedFolders = [];

                //setPageTitle("Recent Files");
            } else {
                processedFiles = items.filter(item => item.type === 'file');
                processedFolders = items.filter(item => item.type === 'folder');
            }

            setFiles(processedFiles);
            setFolders(processedFolders);
        } catch (error) {
            showToast("Failed to load files", "error");
        }
    }, [path]);

    useEffect(() => {
        if (!userService.getCurrentUser()) {
            navigate('/login');
        } else {
            fetchData();
        }
    }, [fetchData, navigate]);

    /**
     * Opens the rename popup for a specific file/folder.
     * @param {Object} file - The file object to rename.
     */
    const openRename = (file) => {
        setSelectedFile(file);
        setTempName(file.fileName || file.name);
        setPopupType('rename');
    };

    /**
     * Opens the delete confirmation popup.
     * @param {string} id - The ID of the item to delete.
     */
    const openDelete = (id) => {
        setSelectedFile({ id });
        setPopupType('delete');
    };

    const openEdit = async (file) => {
        try {
            const fullFile = await fileService.getFile(file.id);
            setSelectedFile(fullFile);
            setPopupType('editText');
        } catch (error) {
            showToast("Could not load file content", "error")
        }
    }

    const handleSaveEdit = async (fileId, newContent) => {
        try {
            await fileService.editFile(fileId, newContent);
            showToast("File saved successfully");
            closePopup();
            fetchData();
        } catch (error) {
            showToast("Failed to save file", "error");
        }
    };

    const openView = async (file) => {
        try {
            const fullFile = await fileService.getFile(file.id);
            setSelectedFile(fullFile);
            setPopupType('viewText');
        } catch {
            showToast("Could not open file", "error");
        }
    }

    /**
     * Closes any open popup and resets selection.
     */
    const closePopup = () => {
        setPopupType(null);
        setSelectedFile(null);
        setTempName("");
    };

    const openShare = async (file) => {
        setSelectedFile(file);
        setPopupType('share');
        setLoading(true);
        try {

            //get list of permission {userId , role}
            let perms = await permsService.getFilePerms(file.id)

            //in case of an error, show to user
            if (perms && perms.error) {
                showToast(users.error, "error");
            }

            //sort so that the owner is on top of the list
            perms = perms.sort((a, b) => {
                if (a.role === 'OWNER') { return -1; }
                if (b.role === 'OWNER') { return 1; }
                return 0;
            });

            //get all the users from the server
            let users = []
            for (let i = 0; i < perms.length; i++) {
                users.push({ ...await userService.getUser(perms[i].userId), permission: perms[i].role })
            }

            setSharedUsers(users)
        } catch (error) {
            showToast("Could not load shared users", "error");
        } finally {
            setLoading(false);
        }
    };

    const handleShare = async (userName) => {
        if (!userName.trim()) return;
        try {

            //getting user's id
            let user = await userService.getUserByUserName(userName)

            if (user && user.error) {
                showToast(add.error, "error");
                return;
            }

            //adding the permission
            let add = await permsService.addPerm(selectedFile.id, user.id, "EDITOR")

            if (add && add.error) {
                showToast(add.error, "error");
                return;
            }

            //call onShare to reGet all the files
            showToast(`Shared with ${userName}`);
            openShare(selectedFile)
        } catch (error) {
            showToast("User not found or sharing failed", "error");
        }
    };

    const handleUpdatePermission = async (userId, newPermission) => {
        try {

            console.log(userId)
            //changing the permission
            let add = await permsService.patchPerm(selectedFile.id, userId, newPermission)

            if (add && add.error) {
                showToast(add.error, "error");
                return;
            }

            //updating the current list without refreshing the page
            showToast("Permission updated");
            const updatedList = sharedUsers.map(user => {
                if (user.userId === userId) {
                    return { ...user, permission: newPermission };
                } else if (selectedFile.hostId === user.userId && newPermission == "OWNER") {
                    return { ...user, permission: "EDITOR" };
                } else return user;
            });
            setSharedUsers(updatedList);

        } catch (error) {
            showToast("Update failed", "error");
        }
    };

    const handleDeletePermission = async (userId) => {
        try {

            //changing the permission
            let add = await permsService.deletePerm(selectedFile.id, userId)

            if (add && add.error) {
                showToast(add.error, "error");
                return;
            }

            showToast("Permission deleted");

            //updating the current list without refreshing the page
            const updatedList = sharedUsers.filter(user => user.userId !== userId);
            setSharedUsers(updatedList);

        } catch (error) {
            showToast("Update failed", "error");
        }
    };


    /**
     * Handles the confirmation action from popups (Rename/Delete).
     */
    const handleConfirm = async () => {
        if (!selectedFile) return;

        try {
            if (popupType === 'rename') {
                if (!tempName.trim()) return;
                await fileService.renameFile(selectedFile.id, tempName);
                showToast("Renamed successfully!");
            }
            else if (popupType === 'delete') {
                let ans = await fileService.deleteFile(selectedFile.id);
                console.log(ans)
                showToast("Deleted successfully!");
            }

            closePopup();
            fetchData();

        } catch (error) {
            showToast("Action failed", "error");
            closePopup();
        }
    };

    /**
    * Toggles the starred status of a file or folder.
    * @param {Object} item - The file or folder object.
    */
    const toggleStar = async (item) => {
        try {
            await fileService.toggleStar(item.id, item.isStarred);
            showToast(item.isStarred ? "Removed from favorites" : "Added to favorites");
            fetchData();
        } catch (error) {
            console.error("Star toggle failed:", error);
            showToast("Action failed", "error");
        }
    };

    /**
     * Creates a new folder.
     * @param {string} folderName - The name of the new folder.
     */
    const createFolder = async (folderName) => {
        if (!folderName.trim()) return;

        const targetPath = (path === 'recent' || path === 'starred' || path === 'trash' || path === 'shared') ? "0" : path;

        try {
            await fileService.createFolder(folderName, targetPath);
            showToast(`Folder "${folderName}" created!`);
            fetchData();
        } catch (error) {
            showToast("Failed to create folder", "error");
        }
    };

    const createFile = async (fileObject) => {
        if (!fileObject) return;

        const targetPath = (path === 'recent' || path === 'starred' || path === 'trash' || path === 'shared') ? "0" : path;

        setUploadingFileName(fileObject.name);
        try {
            const base64Data = await convertToBase64(fileObject);

            await fileService.uploadFile(
                fileObject.name,
                base64Data,
                fileObject.type,
                targetPath
            );

            showToast(`File "${fileObject.name}" uploaded successfully!`);
            fetchData();
        } catch (error) {
            console.error("Upload failed:", error);
            showToast("Failed to upload file", "error");
        } finally {
            setUploadingFileName(null);
        }
    };

    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    const handleSearch = async (query) => {
        if (!query.trim()) {
            fetchData();
            return;
        }

        try {
            const result = await fileService.search(query);
            if (Array.isArray(result)) {
                setFiles(result.filter(item => item.type === 'file'));
                setFolders(result.filter(item => item.type === 'folder'));
            } else {
                setFiles([]);
                setFolders([]);
            }

            //setPageTitle(`Search results for "${query}"`);
            //setPathHistory([{ id: 'search', name: 'Search Results' }]);
        } catch (error) {
            showToast("Search failed. Please try again.", "error");
        }
    };

    const handleDownload = async (file) => {
        setDownloadingFileName(file.fileName);
        try {
            const fullFileData = await fileService.getFile(file.id);

            if (!fullFileData || !fullFileData.content) {
                console.error("Server response for getFile:", fullFileData);
                throw new Error("File data is missing from server response");
            }

            const link = document.createElement('a');
            link.download = fullFileData.fileName;

            if (fullFileData.mimType === 'txt') {
                const blob = new Blob([fullFileData.content], { type: 'text/plain' });
                const url = window.URL.createObjectURL(blob);
                link.href = url;

                document.body.appendChild(link);
                link.click();

                window.URL.revokeObjectURL(url);
            } else {
                link.href = fullFileData.content;
                document.body.appendChild(link);
                link.click();
            }

            document.body.removeChild(link);
            showToast("Download started");
        } catch (error) {
            console.error("Download failed:", error);
            showToast("Download failed: Content missing", "error");
        } finally {
            setDownloadingFileName(null);
        }
    };

    const handleRestore = async (id) => {
        try {
            await fileService.restoreFile(id);
            showToast("Item restored successfully");
            fetchData();
        } catch (error) {
            console.error("Restore failed:", error);
            showToast("Restore failed", "error");
        }
    };

    const openMove = (item) => {
        setSelectedFile(item);
        setPopupType('move');
    };

    const handleMove = async (targetFolderId) => {
        if (!selectedFile) return;

        try {
            await fileService.moveItem(selectedFile.id, targetFolderId);
            showToast(`Moved to folder successfully`);
            closePopup();
            fetchData();
        } catch (error) {
            showToast("Failed to move item", "error");
        }
    };

    const handleAddTextFile = async (fileName, content) => {
        try {
            await fileService.uploadFile(
                fileName,
                content,
                "txt",
                path
            );

            showToast(`File "${fileName} created!`);
            closePopup();
            fetchData();
        } catch (error) {
            showToast("Failed to create file", "error")
        }
    }

    return {
        files, folders, loading,
        popupType, tempName, setTempName,
        toast, setToast,
        openRename, openDelete, closePopup, handleConfirm, createFolder, createFile, toggleStar, selectedFile, sharedUsers, openShare, handleShare, handleUpdatePermission, handleDeletePermission, handleSearch, handleDownload, uploadingFileName, downloadingFileName,
        handleRestore, isTrashView: path === 'trash', openMove, handleMove, handleAddTextFile, setPopupType, openEdit,handleSaveEdit, openView
    };
}