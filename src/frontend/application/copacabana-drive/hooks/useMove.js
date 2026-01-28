import { useState, useEffect } from 'react';
import { fileService } from '../services/fileService';

export const useMove = (movingItemId, movingItemParentId, currentFolderId) => {
    movingItemId = movingItemId ? String(movingItemId) : null;
    const originalParentId = movingItemParentId !== undefined ? String(movingItemParentId) : null;
    const normalizedCurrentId = String(currentFolderId || "0");
    const [destinationName, setDestinationName] = useState("Loading...");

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

                if (normalizedCurrentId === "0" || normalizedCurrentId === "root") {
                    setDestinationName("My Drive");
                } else {
                    const currentFolderData = await fileService.getFile(currentFolderId);
                    setDestinationName(currentFolderData.fileName || "Unknown Folder");
                }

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
        destinationName,
        canMoveHere: !isSelf && !isAlreadyThere && !loading
    };
}