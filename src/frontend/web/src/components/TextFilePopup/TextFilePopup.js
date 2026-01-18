import React from "react";
import PopupWindow from '../PopupWindow/PopupWindow';
import { TextFileContext } from "../../context/TextFileContext";
import './TextFilePopup.css';

function TextFilePopup({ isOpen, mode, initialData, onClose, onSave, onSwitchToEdit }) {
    const {
        name, setName, content, setContent, error, handleConfirm, validation
    } = TextFileContext(onSave, initialData, mode);

    if (!isOpen) return null;

    const isViewMode = mode === 'view';
    const isEditMode = mode === 'edit';
    const isCreateMode = mode === 'create';

    let title = "Create New Text File";
    let confirmText = "Create File";

    if (isViewMode) {
        title = `Viewing: ${initialData?.fileName}`;
        confirmText = "Edit Content";
    } else if (isEditMode) {
        title = `Editing: ${initialData?.fileName}`;
        confirmText = "Save Changes";
    }

    const handleSubmit = () => {
        if (isViewMode) {
            onSwitchToEdit(); 
        } else {
            handleConfirm();
        }
    };

    return (
        <PopupWindow
            isOpen={isOpen}
            title={title}
            confirmText={confirmText}
            onCancel={onClose}
            onConfirm={handleSubmit}
        >
            <div className="text-file-container">
                {isCreateMode && (
                    <div className="mb-3">
                        <label className="form-label small fw-bold text-muted">File Name</label>
                        <div className="input-group">
                            <input 
                                type="text" 
                                className={`form-control ${validation}`}
                                placeholder="filename"
                                value={name} 
                                onChange={(e) => setName(e.target.value)} 
                                autoFocus
                            />
                            <span className="input-group-text">.txt</span>
                        </div>
                        {error && <div className="text-danger small mt-1">{error}</div>}
                    </div>
                )}

                <div className="mb-1">
                    <label className="form-label small fw-bold text-muted">
                        {isViewMode ? "Content (Read Only)" : "Content"}
                    </label>
                    <textarea
                        className={`form-control text-editor-area ${isViewMode ? 'view-only' : ''}`}
                        rows="12"
                        placeholder="File is empty..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        readOnly={isViewMode} 
                    />
                </div>
            </div>
        </PopupWindow>
    );
}

export default TextFilePopup;