import { useState, useEffect } from "react"
import { useLocation } from "react-router-dom";
import { fileService } from '../services/fileService';

/**
 * Manage navigation, breadcrumbs, and page titles.
 * @param {*} folderId - Current folder ID from URL
 * @param {*} navigate - Router navigation function
 * @returns 
 */
export const NavigationContext = (folderId, navigate) => {
    // State for the current path/folder ID  
    const [path, setPath] = useState(folderId || "0");
    const location = useLocation();
    // State for breadcrumb history
    const [pathHistory, setPathHistory] = useState([{ id: "0", name: "My Drive", icon: "bi-hdd-fill" }]);
    // State for the current page title
    const [pageTitle, setPageTitle] = useState("My Drive");

    // Sync internal path state when URL folderId changes
    useEffect(() => {
        const handlePathChange = async () => {
            const newPath = folderId || "0";
            
            setPath(newPath);

            if (["recent", "starred", "trash", "shared"].includes(newPath)) {
                const specialMap = {
                    "recent": { name: "Recent Files", icon: "bi-clock-history" },
                    "starred": { name: "Starred Files", icon: "bi-star-fill" },
                    "trash": { name: "Trash", icon: "bi-trash-fill" },
                    "shared": { name: "Shared with me", icon: "bi-people-fill" }
                };
                const info = specialMap[newPath];
                setPathHistory([{ id: newPath, name: info.name, icon: info.icon }]);
                setPageTitle(info.name);
                return;
            }

            if (newPath === "0") {
                setPathHistory([{ id: "0", name: "My Drive", icon: "bi-hdd-fill" }]);
                setPageTitle("My Drive");
                return;
            }

            const existingIndex = pathHistory.map(item => String(item.id)).lastIndexOf(String(newPath));

            if (existingIndex !== -1) {
                const newHistory = pathHistory.slice(0, existingIndex + 1);
                setPathHistory(newHistory);
                setPageTitle(newHistory[newHistory.length - 1].name);
            } 
            else {
                let folderName = location.state?.folderName; 
                
                if (!folderName) {
                    try {
                        const folderData = await fileService.getFile(newPath);
                        folderName = folderData.fileName;
                    } catch (error) {
                        console.error("Failed to fetch folder name for navigation", error);
                        folderName = "Unknown Folder";
                    }
                }
                setPathHistory(prev => {
                    if (prev.length > 0 && String(prev[prev.length - 1].id) === String(newPath)) {
                        return prev;
                    }
                    return [...prev, { id: newPath, name: folderName, icon: "bi-folder2-open" }];
                });
                setPageTitle(folderName);
            }
        };

        handlePathChange();

    }, [folderId, location.state]);

    /**
     * Navigates into a specific folder.
     * @param {*} id 
     * @param {*} name 
     */
    const enterFolder = (id, name) => {
        navigate(`/drive/${id}`, { state: { folderName: name } });
    }

    /**
     * Navigates back to a previous point in the breadcrumb history.
     * @param {*} tragetId 
     * @param {*} index 
     */
    const navigateToBreadcrumb = (targetId, index) => {
        navigate(targetId === "0" ? "/drive" : `/drive/${targetId}`);
    }

    /**
     * Handles sidebar navigation (Recent, Starred, Trash, etc.).
     * @param {*} filterType 
     */
    const filterFiles = (filterType) => {
        switch (filterType) {
            case 'recent':
                setPath('recent');
                setPathHistory([{ id: 'recent', name: 'Recent', icon: 'bi-clock-history' }]);
                setPageTitle("Recent Files");
                navigate('/drive/recent');
                break;
            case 'starred':
                setPath('starred');
                setPathHistory([{ id: 'starred', name: 'Starred', icon: 'bi-star-fill' }]);
                setPageTitle("Starred Files");
                navigate('/drive/starred');
                break;
            case 'trash':
                setPath('trash');
                setPathHistory([{ id: 'trash', name: 'Trash', icon: 'bi-trash' }]);
                setPageTitle("Trash");
                navigate('/drive/trash');
                break;
            case 'shared': 
                setPath('shared');
                setPathHistory([{ id: 'shared', name: 'Shared with me', icon: 'bi-people-fill' }]);
                navigate('/drive/shared');
                break;
            default:
                setPath('0');
                setPathHistory([{ id: '0', name: 'My Drive', icon: 'bi-hdd' }]);
                setPageTitle("My Drive");
                navigate('/drive');
        }
    };

    return {
        path,
        pathHistory,
        pageTitle,
        enterFolder,
        navigateToBreadcrumb,
        filterFiles,
        setPathHistory,
        setPageTitle
    }
}