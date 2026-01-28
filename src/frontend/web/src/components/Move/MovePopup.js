import React from 'react';
import { MoveContext } from '../../context/MoveContext';
import MoveFolderItem from './MoveFolderItem';
import './MovePopup.css';


function MovePopup({ onConfirm, movingItem }) {
    const { 
        folders, windowPath, loading, navigateIn, goBack, currentLocationName, canMoveHere
    } = MoveContext(movingItem);

    return (
        <div className="move-modal-wrapper">
            <div className="move-modal-nav d-flex align-items-center mb-3">
                {windowPath !== "0" && (
                    <button className="btn btn-sm btn-back me-2" onClick={goBack}>
                        <i className="bi bi-arrow-left"></i>
                    </button>
                )}
                <div className="location-label">
                    <small className="text-muted d-block">Move to:</small>
                    <span className="fw-bold">{currentLocationName}</span>
                </div>
            </div>

            <div className="move-folders-list list-group shadow-sm">
                {loading ? (
                    <div className="p-4 text-center"><div className="spinner-border spinner-border-sm"></div></div>
                ) : folders.length === 0 ? (
                    <div className="empty-folders-msg">
                        <i className="bi bi-folder-x"></i>
                        <p>No subfolders available</p>
                    </div>
                ) : (
                    folders.map(folder => (
                        <MoveFolderItem 
                            key={folder.id} 
                            folder={folder} 
                            onNavigate={navigateIn} 
                        />
                    ))
                )}
            </div>

            <div className="move-modal-footer mt-4">
                <button 
                    className="btn btn-primary w-100 py-2 rounded-pill" 
                    onClick={() => onConfirm(windowPath)}
                    disabled={!canMoveHere}
                >
                    {!canMoveHere ? "Already here" : "Move Here"}
                </button>
            </div>
        </div>
    );
}

export default MovePopup;