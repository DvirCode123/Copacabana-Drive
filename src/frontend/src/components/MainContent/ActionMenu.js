import React from "react";

function ActionMenu({ type, mimType, onRename, onDelete, onEdit, onShare, onStar, isStarred, onDownload, onRestore, isTrashView, onMove }) {
    const isEditableText = type === 'file' && mimType === 'txt';

    const toggleButtonStyle = {
        color: 'var(--text-secondary)', 
        fontSize: '1.2rem',
        opacity: 0.8,
        transition: 'opacity 0.2s',
    };

    const menuStyle = {
        backgroundColor: 'var(--main-bg)', 
        borderColor: 'var(--border-color)',
        zIndex: 1050
    };

    const itemStyle = {
        color: 'var(--text-window)', 
    };

    return (
        <div className="dropdown" onClick={(e) => e.stopPropagation()}> 
            
            <button 
                className="btn btn-sm btn-link p-0 border-0 action-menu-btn" 
                type="button" 
                data-bs-toggle="dropdown" 
                aria-expanded="false" 
            >
                <i className="bi bi-three-dots-vertical" style={toggleButtonStyle}></i>
            </button>

            <ul className="dropdown-menu dropdown-menu-end shadow" style={menuStyle}>
                {!isTrashView && (
                    <>
                        <li>
                            <button className="dropdown-item d-flex align-items-center gap-2" style={itemStyle} type="button" onClick={onRename}>
                                <i className="bi bi-input-cursor"></i> Rename
                            </button>
                        </li>
                        <li>
                            <button className="dropdown-item d-flex align-items-center gap-2" style={itemStyle} type="button" onClick={onStar}>
                                <i className={`bi ${isStarred ? 'bi-star-fill text-warning' : 'bi-star'}`}></i> 
                                {isStarred ? 'Unfavorite' : 'Favorite'}
                            </button>
                        </li>
                        <li>
                            <button className="dropdown-item d-flex align-items-center gap-2" style={itemStyle} type="button" onClick={onShare}>
                                <i className="bi bi-person-fill-add"></i> Share
                            </button>
                        </li>
                        <li>
                            <button className="dropdown-item d-flex align-items-center gap-2" style={itemStyle} type="button" onClick={onMove}>
                                <i className="bi bi-folder-symlink"></i> Move to...
                            </button>
                        </li>
                        
                        {type === 'file' && (
                            <>
                                <li><hr className="dropdown-divider" style={{ borderColor: 'var(--border-color)' }} /></li>
                                <li>
                                    <button className="dropdown-item d-flex align-items-center gap-2" style={itemStyle} type="button" onClick={onDownload}>
                                        <i className="bi bi-download"></i> Download
                                    </button>
                                </li>
                                {isEditableText && (
                                    <li>
                                        <button className="dropdown-item d-flex align-items-center gap-2" style={itemStyle} type="button" onClick={onEdit}>
                                            <i className="bi bi-pencil-fill"></i> Edit Content
                                        </button>
                                    </li>
                                )}
                            </>
                        )}
                        <li><hr className="dropdown-divider" style={{ borderColor: 'var(--border-color)' }} /></li>
                    </>
                )}

                {isTrashView && (
                    <li>
                        <button className="dropdown-item d-flex align-items-center gap-2 text-primary" type="button" onClick={onRestore}>
                            <i className="bi bi-arrow-counterclockwise"></i> Restore
                        </button>
                    </li>
                )}

                <li>
                    <button className="dropdown-item d-flex align-items-center gap-2 text-danger" type="button" onClick={onDelete}>
                        <i className="bi bi-trash-fill"></i>
                        {isTrashView ? "Delete Forever" : "Move to Trash"}
                    </button>
                </li>
            </ul>
        </div>
    );
}

export default ActionMenu;