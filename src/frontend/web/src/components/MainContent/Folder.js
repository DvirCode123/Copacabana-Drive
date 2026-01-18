import React from "react";
import "./MainContent.css";
import ActionMenu from "./ActionMenu";
import service from "../../services/auth"

function Folder({ folder, onRename, onDelete, onEnter, onStar, onShare, onRestore, isTrashView, onMove }) {
    const handleEnter = () => {
        if (isTrashView) return;
        onEnter(folder.id, folder.fileName);
    };

    const userId = service.getUserId();

    return (
        <div className="folder-card d-flex justify-content-between align-items-center" onDoubleClick={handleEnter} style={{ cursor: isTrashView ? "default" : "pointer" }}>
            <div className="d-flex align-items-center gap-2 text-truncate">
                <i className="bi bi-folder-fill folder-icon"></i>
                <span className="folder-name p-1 text-truncate">
                    {folder.fileName}
                </span>
            </div>

            <div onClick={(e) => e.stopPropagation()}>
                <ActionMenu
                    type="folder"
                    onRename={() => onRename(folder)}
                    onDelete={() => onDelete(folder.id)}
                    onStar={() => onStar(folder)}
                    isStarred={folder.starred.includes(userId)}
                    onShare={() => onShare(folder)}
                    onRestore={() => onRestore(folder.id)}
                    isTrashView={isTrashView}
                    onMove={() => onMove(folder)}
                />
            </div>

        </div>
    )
}

export default Folder;