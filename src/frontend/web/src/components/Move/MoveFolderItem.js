import React from 'react';


const MoveFolderItem = ({ folder, onNavigate }) => {
    return (
        <button
            className="list-group-item list-group-item-action d-flex justify-content-between align-items-center move-folder-row"
            onClick={() => onNavigate(folder)}
        >
            <div className="text-truncate">
                <i className="bi bi-folder2 me-2 text-warning"></i>
                <span className="folder-name-text">{folder.fileName}</span>
            </div>
            <i className="bi bi-chevron-right small text-muted"></i>
        </button>
    );
};

export default MoveFolderItem;