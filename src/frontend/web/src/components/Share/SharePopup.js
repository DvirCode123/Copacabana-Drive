import React, { useState } from 'react';
import PopupWindow from '../PopupWindow/PopupWindow';
import SharedUserList from './SharedUserList';
import './SharePopup.css';

/**
 * Component for the Share File/Folder dialog.
 * Integrates search input and the shared users list.
 */
function SharePopup({ isOpen, file, sharedUsers, onShare, onUpdatePermission, onDeletePermission, onClose }) {
    const [email, setEmail] = useState("");

    const handleShareClick = () => {
        if (email.trim()) {
            onShare(email);
            setEmail("");
        }
    };

    return (
        <PopupWindow 
            isOpen={isOpen} 
            title={`Share "${file?.fileName}"`} 
            confirmText="Done" 
            onCancel={onClose} 
            onConfirm={onClose}
        >
            <div className="input-group mb-4 shadow-sm rounded">
                <input 
                    type="email" 
                    className="form-control" 
                    placeholder="Add people by email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleShareClick()}
                />
                <button className="btn btn-primary px-4" type="button" onClick={handleShareClick}>
                    Share
                </button>
            </div>

            <SharedUserList 
                users={sharedUsers} 
                onUpdatePermission={onUpdatePermission}
                onDeletePermission={onDeletePermission} 
            />
        </PopupWindow>
    );
}

export default SharePopup;