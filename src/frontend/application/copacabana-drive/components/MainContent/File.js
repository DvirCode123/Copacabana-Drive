import React from "react";
import ActionMenu from './ActionMenu'
import UserDisplay from "./UserDisplay";
import { formatDate } from "../../utils/DateUtils";
import services from '../../services/authService'
import {View, Text, TouchableOpacity} from 'react-native'
import { styles } from "./styles";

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

    const disabled = !(isViewable && !isTrashView);
    const userId = services.getUserId();

    return (
        <View style={styles.fileRow}>
            <TouchableOpacity style={styles.nameCell} onPress={handleNameClick} disabled={disabled}>
                    <Text style={isTrashView && styles.textMuted} 
                    numberOfLines={1} 
                    ellipsizeMode="tail">
                        {file.fileName}
                    </Text>
            </TouchableOpacity>
            <View style={styles.userCell}>
                <UserDisplay userId={file.hostId} />
            </View>
            <View style={styles.dateCell}>
                <Text style={isTrashView && styles.textMuted}>{formatDate(file.lastUpdated)}</Text>
            </View>
            <View style={styles.actionCell}>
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
                    onMove={() => onMove("0", file.id, file.fileName, file.parentId)}
                />
            </View>
        </View>
    );
}

export default File;
