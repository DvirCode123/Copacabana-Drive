import React from "react";
import ActionMenu from "./ActionMenu";
import { formatDate } from "../../utils/DateUtils";
import UserDisplay from "./UserDisplay";
import service from "../../services/authService"
import {View, Text, TouchableOpacity} from 'react-native'
import { styles } from "./styles";

function FolderRow({ folder, onRename, onDelete, onEnter, onStar, onShare, onRestore, isTrashView, onMove }) {
    const handleEnter = () => {
        if (isTrashView) return;
        onEnter(folder.id, folder.fileName);
    };

    const userId = service.getUserId();

    return (
        <View style={styles.fileRow}>
            <TouchableOpacity disabled={isTrashView} style={styles.nameCell} onPress={handleEnter}>
                <Text style={isTrashView && styles.textMuted} 
                numberOfLines={1} 
                ellipsizeMode="tail">
                    {folder.fileName}
                </Text>
            </TouchableOpacity>
            <View style={styles.userCell}>
                <UserDisplay userId={folder.hostId || folder.userId} /> 
            </View>
            <View style={styles.dateCell}>
                <Text style={isTrashView && styles.textMuted}>{folder.lastUpdated ? formatDate(folder.lastUpdated) : "-"}</Text>
            </View>
            <View style={styles.actionCell}>
                <ActionMenu
                    type="folder"
                    onRename={() => onRename(folder)}
                    onDelete={() => onDelete(folder.id)}
                    onStar={() => onStar(folder)}
                    isStarred={folder.starred.includes(userId)}
                    onShare={() => onShare(folder)}
                    onRestore={() => onRestore(folder.id)}
                    isTrashView={isTrashView}
                    onMove={() => onMove("0", folder.id, folder.fileName, folder.parentId)}
                />
            </View>
        </View>
    );
}

export default FolderRow;