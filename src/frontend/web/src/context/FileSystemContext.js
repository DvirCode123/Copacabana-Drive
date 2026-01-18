import { useState, useCallback, useEffect, useMemo } from 'react';
import { fileService } from '../services/fileService';
import userService from '../services/userService';

/**
 * Manage file system data (files/folders) and server synchronization.
 * @param {string} path - Current folder ID or filter type (e.g., 'recent')
 * @param {function} showToast - Function to display notifications
 * @param {function} navigate - Router navigation function
 */
export const FileSystemContext = (path, showToast, navigate) => {
    // State for storing file system structure and loading status
    const [folders, setFolders] = useState([]);
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(false);

    // Filters and sorts
    const [filterType, setFilterType] = useState('all');
    const [sortOption, setSortOption] = useState('name-asc');

    /**
     * Asynchronous function to fetch data from the server based on the current path.
     */
    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            // Verify user authentication before fetching
            const userData = await userService.getCurrentUser();
            if (!userData || userData.error) {
                userService.logout();
                navigate('/login');
                return;
            }

            let filesData;

            // Determine which API endpoint to call based on path
            if (path === 'recent') {
                filesData = await fileService.getFilesForRecent();
            } else {
                filesData = await fileService.getAllFiles(path);
            }

            // Normalize response data (ensure it's an array)
            const items = Array.isArray(filesData) ? filesData : (filesData.files || []);
            let processedFiles = [];
            let processedFolders = [];

            // Process and filter data based on the view type
            if (path === 'recent') {
                processedFiles = items.filter(item => item.type === 'file' && !item.trashed)
                                      .sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
                processedFolders = [];
            } else {
                processedFiles = items.filter(item => item.type === 'file');
                processedFolders = items.filter(item => item.type === 'folder');
            }

            // Update state
            setFiles(processedFiles);
            setFolders(processedFolders);

        } catch (error) {
            console.error(error);
            showToast("Failed to load files", "error");

        } finally {
            setLoading(false); 
        }
    }, [path, navigate, showToast]);

    // Trigger fetch when the path or dependencies change
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Filter Folders
    const filteredFolders = useMemo(() => {
        if (filterType === "image" || filterType === "text") return []; 
        
        let result = [...folders];
        
        result.sort((a, b) => {
            if (sortOption === "name-asc") return a.fileName.localeCompare(b.fileName);
            if (sortOption === "name-desc") return b.fileName.localeCompare(a.fileName);
            if (sortOption === "date-desc") return new Date(b.lastUpdated) - new Date(a.lastUpdated);
            if (sortOption === "date-asc") return new Date(a.lastUpdated) - new Date(b.lastUpdated);
            return 0;
        });
        
        return result;
    }, [folders, filterType, sortOption]);


    // Filter 
    const isImage = (type) => {
        if (!type) return false;
        const lowerType = type.toLowerCase();
        
        const supportedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
        if (supportedExtensions.includes(lowerType)) return true;

        if (lowerType.startsWith('image/')) return true;

        return false;
    };

    const filteredFiles = useMemo(() => {
        let result = [...files]

        if (filterType === "image") {
            result = result.filter(f => isImage(f.mimType))
        } else if (filterType === "text") {
            result = result.filter(f => f.mimType === 'txt');
        }

        result.sort((a, b) => {
            if (sortOption === "name-asc") return a.fileName.localeCompare(b.fileName);
            if (sortOption === "name-desc") return b.fileName.localeCompare(a.fileName);
            if (sortOption === "date-desc") return new Date(b.lastUpdated) - new Date(a.lastUpdated);
            if (sortOption === "date-asc") return new Date(a.lastUpdated) - new Date(b.lastUpdated);
            return 0;
        });

        return result;
    }, [files, filterType, sortOption]);

    return {
        files: filteredFiles, 
        folders: filteredFolders,
        loading,
        fetchData, 
        setFiles,
        setFolders,
        setLoading,
        filterType, 
        setFilterType,
        sortOption, 
        setSortOption
    };
}