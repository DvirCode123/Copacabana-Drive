import { useState } from 'react'
import { fileService } from "../services/fileService";

export const useFileViewer = (setLoading) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [viewMode, setViewMode] = useState(null);

    const isImage = (mimeType) => {
        if (!mimeType) return false;
        const lower = mimeType.toLowerCase();
        return lower.startsWith('image/') || ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(lower);
    };

    const fetchAndOpen = async (fileStub, mode) => {
        setLoading(true);
        try {
            const fullFile = await fileService.getFile(fileStub.id);
            if (!fullFile) throw new Error("File not found");

            setSelectedFile(fullFile);

            if (mode === 'edit') {
                setViewMode('text-edit');
            } else {
                if (fullFile.mimType === 'txt') {
                    setViewMode('text-view');
                } else if (isImage(fullFile.mimType)) {
                    setViewMode('image');
                } else {
                    console.log("Preview not available");
                    closeViewer();
                }
            }
        } catch (error) {
            console.error("Failed to open file:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenView = (file) => fetchAndOpen(file, 'view');
    const handleOpenEdit = (file) => fetchAndOpen(file, 'edit');

    const closeViewer = () => {
        setSelectedFile(null);
        setViewMode(null);
    };

    const switchToEdit = () => {
        setViewMode('text-edit');
    };

    const handleOpenCreate = () => {
        setSelectedFile(null);
        setViewMode('text-create');
    };

    return {
        selectedFile,
        viewMode,
        handleOpenView,
        handleOpenEdit,
        closeViewer,
        switchToEdit,
        handleOpenCreate
    };
}