import { useState, useEffect } from 'react';
import { fileService } from '../services/fileService';

export const MoveContext = (movingItemId, movingItemParentId, currentFolderId) => {
    movingItemId = movingItemId ? String(movingItemId) : null;
    const originalParentId = movingItemParentId !== undefined ? String(movingItemParentId) : null;
    const normalizedCurrentId = String(currentFolderId || "0");

    const [folders, setFolders] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!movingItemId) return;

        const loadFolders = async () => {
            setLoading(true);
            try {
                const data = await fileService.getAllFiles(currentFolderId);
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
    }, [currentFolderId, movingItemId]);

    const isSelf = String(currentFolderId) === movingItemId;
    const isAlreadyThere = normalizedCurrentId === originalParentId;

    return {
        folders,
        loading,
        currentFolderId,
        canMoveHere: !isSelf && !isAlreadyThere && !loading
    };
}