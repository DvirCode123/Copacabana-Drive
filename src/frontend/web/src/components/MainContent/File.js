import React from "react";
import "./MainContent.css";
import ActionMenu from './ActionMenu'
import UserDisplay from "./UserDisplay";
import { formatDate } from "../../utils/dateUtils";
import { getFileIconClass } from "../../utils/fileIcons";
import services from '../../services/auth'

function File({ file, onRename, onDelete, onEdit, onStar, onShare, onDownload, onRestore, isTrashView, onMove, onView }) {
    const checkIsViewable = (type) => {
        if (!type) return false;
        const lowerType = type.toLowerCase();
        
        const supportedExtensions = ['txt', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
        if (supportedExtensions.includes(lowerType)) return true;

        if (lowerType.startsWith('image/')) return true;

        return false;
    };

    const isViewable = checkIsViewable(file.mimType);
    
    const handleNameClick = () => {
        if (isViewable && !isTrashView) {
            onView(file);
        }
    };

    const cursorStyle = (isViewable && !isTrashView) ? 'pointer' : 'default';
    const textClass = isTrashView ? 'text-muted' : 'text-primary';
    const iconClass = getFileIconClass(file.mimType, file.fileName);
    const userId = services.getUserId();

    return (
        <tr>
            <td onClick={handleNameClick} style={{ cursor: cursorStyle }}>
                <div className="d-flex align-items-center">
                    <i className={`bi ${iconClass} me-2 ${textClass}`} style={{ fontSize: '1.2rem' }}></i>
                    <span className={`file-name-clickable ${isTrashView ? 'text-muted' : ''}`}>
                        {file.fileName}
                    </span>
                </div>
            </td>
            <td>
                <UserDisplay userId={file.hostId} />
            </td>
            <td className={isTrashView ? 'text-muted' : ''}>{formatDate(file.lastUpdated)}</td>
            <td>
                <ActionMenu
                    type="file"
                    mimType={file.mimType}
                    onRename={() => onRename(file)}
                    onDelete={() => onDelete(file.id)}
                    onEdit={() => onEdit(file)}
                    onStar={() => onStar(file)}
                    isStarred={file.starred.includes(userId)}
                    onShare={() => onShare(file)}
                    onDownload={() => onDownload(file)}
                    onRestore={() => onRestore(file.id)}
                    isTrashView={isTrashView}
                    onMove={() => onMove(file)}
                />
            </td>
        </tr>
    );
}

export default File;
