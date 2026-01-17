import React from "react";
import ActionMenu from "./ActionMenu";
import { formatDate } from "../../utils/dateUtils";
import UserDisplay from "./UserDisplay";
import service from "../../services/auth"

function FolderRow({ folder, onRename, onDelete, onEnter, onStar, onShare, onRestore, isTrashView, onMove }) {
    const handleEnter = () => {
        if (isTrashView) return;
        onEnter(folder.id, folder.fileName);
    };

    const userId = service.getUserId();

    return (
        <tr>
            <td onClick={handleEnter} style={{ cursor: isTrashView ? "default" : "pointer" }}>
                <div className="d-flex align-items-center">
                    <i className={`bi bi-folder-fill me-2 ${isTrashView ? 'text-muted' : 'var(--text-primary)'}`} style={{ fontSize: '1.2rem' }}></i>
                    <span className={`folder-name text-truncate ${isTrashView ? 'text-muted' : ''}`} style={{ maxWidth: '300px' }}>
                        {folder.fileName}
                    </span>
                </div>
            </td>
            <td>
                <UserDisplay userId={folder.hostId || folder.userId} /> 
            </td>
            <td className={isTrashView ? 'text-muted' : ''}>
                {folder.lastUpdated ? formatDate(folder.lastUpdated) : "-"}
            </td>
            <td>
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
            </td>
        </tr>
    );
}

export default FolderRow;