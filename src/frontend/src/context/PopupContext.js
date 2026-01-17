import { useState, useCallback } from 'react';

export const PopupContext = () => {
    // Popup & Selection State
    const [popupType, setPopupType] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [tempName, setTempName] = useState("");

    // Share State
    const [sharedUsers, setSharedUsers] = useState([]);

    // Notification State
    const [toast, setToast] = useState({ message: '', type: '' });

    // Upload/Download State
    const [uploadingFileName, setUploadingFileName] = useState(null);
    const [downloadingFileName, setDownloadingFileName] = useState(null);

    const showToast = useCallback((message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast({ message: '', type: '' }), 3000);
    }, []);

    const closePopup = useCallback(() => {
        setPopupType(null);
        setSelectedFile(null);
        setTempName("");
        setSharedUsers([]);
    }, []);

    const openRename = useCallback((file) => {
        setSelectedFile(file);
        setTempName(file.fileName || file.name);
        setPopupType('rename');
    }, []);

    const openDelete = useCallback((fileId) => {
        setSelectedFile({ id: fileId }); 
        setPopupType('delete');
    }, []);

    const openMove = useCallback((file) => {
        setSelectedFile(file);
        setPopupType('move');
    }, []);

    const openEdit = useCallback((file) => {
        setSelectedFile(file);
        setPopupType('editText');
    }, []);

    const openView = useCallback((file) => {
        setSelectedFile(file);
        setPopupType('viewText');
    }, []);

    const openShare = useCallback((file) => {
        setSelectedFile(file);
        setPopupType('share');
    }, []);

    return {
        popupType, setPopupType,
        selectedFile, setSelectedFile,
        tempName, setTempName,
        sharedUsers, setSharedUsers, 
        toast, showToast,
        uploadingFileName, setUploadingFileName,
        downloadingFileName, setDownloadingFileName,
        closePopup,
        openRename, openDelete, openMove, openEdit, openView, openShare
    };
};