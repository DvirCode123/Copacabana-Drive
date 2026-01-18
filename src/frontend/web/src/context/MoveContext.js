import { useState, useEffect } from 'react';
import { fileService } from '../services/fileService';

export const MoveContext = (movingItem) => {
    const movingItemId = movingItem?.id ? String(movingItem.id) : null;
    const originalParentId = movingItem?.parentId !== undefined ? String(movingItem.parentId) : null;

    const [folders, setFolders] = useState([]);
    const [windowPath, setWindowPath] = useState("0");
    const [pathHistory, setPathHistory] = useState([{ id: "0", name: "My Drive" }]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!movingItemId) return;

        const loadFolders = async () => {
            setLoading(true);
            try {
                const data = await fileService.getAllFiles(windowPath);
                const onlyFolders = Array.isArray(data)
                    ? data.filter(f => 
                        f.type === 'folder' && 
                        String(f.id) !== movingItemId
                      )
                    : [];
                setFolders(onlyFolders);
            } catch (error) {
                console.error("Load folders error:", error);
            } finally {
                setLoading(false);
            }
        };
        loadFolders();
    }, [windowPath, movingItemId]);

    const navigateIn = (folder) => {
        setWindowPath(String(folder.id));
        setPathHistory(prev => [...prev, { id: folder.id, name: folder.fileName }]);
    };

    const goBack = () => {
        if (pathHistory.length <= 1) return;
        const newHistory = [...pathHistory];
        newHistory.pop();
        setPathHistory(newHistory);
        setWindowPath(String(newHistory[newHistory.length - 1].id));
    };

    const isCurrentLocation = originalParentId !== null && String(windowPath) === originalParentId;
    const isSelf = String(windowPath) === movingItemId;

    return {
        folders,
        windowPath,
        pathHistory,
        loading,
        navigateIn,
        goBack,
        currentLocationName: pathHistory[pathHistory.length - 1].name,
        canMoveHere: !isCurrentLocation && !isSelf && !loading
    };
}