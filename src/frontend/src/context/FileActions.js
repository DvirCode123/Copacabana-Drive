import { fileService } from '../services/fileService';
import { permsService } from "../services/permsService";
import { userService } from '../services/userService';

/**
 * Manage all file-related actions (CRUD, permissions, etc.).
 * @param {*} nav - Navigation context
 * @param {*} fs  - FileSystem context
 * @param {*} popup - Popup context
 * @returns 
 */
export const FileActions = (nav, fs, popup) => {
    // Destructure necessary values and functions from other hooks
    const { path, setPageTitle, setPathHistory } = nav;
    const { fetchData, setFiles, setFolders, setLoading } = fs;
    const { 
        showToast, 
        setUploadingFileName, 
        setDownloadingFileName, 
        closePopup, 
        setSharedUsers,
        setPopupType,
        setSelectedFile,
        selectedFile 
    } = popup;

    /**
     * Helper to convert file object to Base64 string.
     */
    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    /**
     * Renames a file or folder.
     */
    const handleRename = async (id, newName) => {
        setLoading(true);
        if (!id || !newName.trim()) return;

        try {
            let ans = await fileService.renameFile(id, newName);
            if (ans && ans.error) {
                showToast(ans.error, "error");
                return;
            }
            showToast("Renamed successfully!");
            closePopup();
            fetchData();
        } catch (error) {
            console.error(error);
            showToast("Rename failed", "error");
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
                showToast(ans.error, "error");
                return;
            }
            showToast("Deleted successfully!");
            closePopup();
            fetchData();
        } catch (error) {
            console.error(error);
            showToast("Delete failed", "error");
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

        const targetPath = ['recent', 'starred', 'trash', 'shared'].includes(path) ? "0" : path;

        try {
            let ans = await fileService.createFolder(folderName, targetPath);
            if (ans && ans.error) {
                showToast(ans.error, "error");
                return;
            }
            showToast(`Folder "${folderName}" created!`);
            fetchData();
        } catch (error) {
            showToast("Failed to create folder", "error");
        } finally {
            setLoading(false)
        }
    };

    /**
     * Uploads a file to the current path.
     */
    const createFile = async (fileObject) => {
        setLoading(true)
        if (!fileObject) return;

        const targetPath = ['recent', 'starred', 'trash', 'shared'].includes(path) ? "0" : path;

        setUploadingFileName(fileObject.name);

        try {
            const base64Data = await convertToBase64(fileObject);
            let ans = await fileService.uploadFile(
                fileObject.name,
                base64Data,
                fileObject.type,
                targetPath
            );

            if (ans && ans.error) {
                showToast(ans.error, "error");
                return;
            }

            showToast(`File "${fileObject.name}" uploaded successfully!`);
            fetchData();
        } catch (error) {
            console.error("Upload failed:", error);
            showToast("Failed to upload file", "error");
        } finally {
            setUploadingFileName(null);
            setLoading(false)
        }
    };

    /**
     * Moves a file/folder to a new parent folder.
     */
    const handleMove = async (fileToMove, targetFolderId) => {
        setLoading(true)
         if (!fileToMove || !targetFolderId) {
             showToast("Missing destination folder", "error");
             return;
         }
         try {
            let ans = await fileService.moveItem(fileToMove.id, targetFolderId);
            if (ans && ans.error) {
                showToast(ans.error, "error");
                return;
            }
            showToast(`Moved successfully`);
            closePopup();
            fetchData();
         } catch (error) {
            showToast("Failed to move item", "error");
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
            const userId = (await userService.getCurrentUser()).userId
            let ans = await fileService.toggleStar(item.id, item.starred.includes(userId));
            if (ans && ans.error) {
                showToast(ans.error, "error");
                return;
            }
            showToast(item.starred.includes(userId) ? "Removed from favorites" : "Added to favorites");
            fetchData();
        } catch (error) {
            showToast("Action failed", "error");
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
            
            showToast("Download started");
        } catch (error) {
            console.error("Download failed:", error);
            showToast("Download failed", "error");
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
                showToast(ans.error, "error");
                return;
            }
            showToast("Item restored successfully");
            fetchData();
        } catch (error) {
            showToast("Restore failed", "error");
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
            const targetPath = ['recent', 'starred', 'trash', 'shared'].includes(path) ? "0" : path;
            let ans = await fileService.uploadFile(fileName, content, "txt", targetPath);
            if (ans && ans.error) {
                showToast(ans.error, "error");
                return;
            }
            showToast(`File "${fileName}" created!`);
            closePopup();
            fetchData();
        } catch (error) {
            showToast("Failed to create file", "error");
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
                showToast(ans.error, "error");
                return;
            }
            showToast("File saved successfully");
            closePopup();
            fetchData(); 
        } catch (error) {
            showToast("Failed to save file", "error");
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
                showToast(result.error, "error");
                return;
            }
            if (Array.isArray(result)) {
                setFiles(result.filter(item => item.type === 'file'));
                setFolders(result.filter(item => item.type === 'folder'));
            } else {
                setFiles([]);
                setFolders([]);
            }
            setPageTitle(`Search results for "${query}"`);
            setPathHistory([{ id: 'search', name: 'Search Results' }]);
        } catch (error) {
            showToast("Search failed", "error");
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
        setPopupType('share'); 
        
        try {
            let perms = await permsService.getFilePerms(file.id);
            if (perms && perms.error) {
                showToast("Error loading permissions", "error");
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
            showToast("Could not load shared users", "error");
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
                showToast(user.error, "error");
                return;
            }
            let add = await permsService.addPerm(selectedFile.id, user.id, "EDITOR");
            if (add && add.error) {
                showToast(add.error, "error");
                return;
            }
            showToast(`Shared with ${userName}`);
            openShare(selectedFile); 
        } catch (error) {
            showToast("Sharing failed", "error");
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
                showToast(res.error, "error");
                return;
            }
            showToast("Permission updated");
            setSharedUsers(prev => prev.map(user => 
                user.userId === userId ? { ...user, permission: newPermission } : user
            ));
        } catch (error) {
            showToast("Update failed", "error");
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
                showToast(res.error, "error");
                return;
            }
            showToast("Permission deleted");
            setSharedUsers(prev => prev.filter(user => user.userId !== userId));
        } catch (error) {
            showToast("Action failed", "error");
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
            setPopupType('editText');
        } catch (error) {
            console.error(error);
            showToast("Failed to load file content", "error");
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


    const handleOpenView = async (file) => {
        setLoading(true)

        if (!file) return;
        try {
            const fullFile = await fileService.getFile(file.id);
            if (!fullFile) throw new Error("File not found");
            setSelectedFile(fullFile);

            if (fullFile.mimType === 'txt') {
                setPopupType('viewText');
            } else if (isImage(fullFile.mimType)) {
                setPopupType('viewImage'); 
            } else {
                showToast("Preview not available for this file type", "error");
            }
        } catch (error) {
            console.error(error);
            showToast("Failed to open file", "error");
        } finally {
            setLoading(false)
        }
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
        handleOpenView
    };
};