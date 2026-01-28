import React, {useMemo} from "react";
import ActionMenu from "./ActionMenu";
import { formatDate } from "../../utils/DateUtils";
import UserDisplay from "./UserDisplay";
import service from "../../services/authService"
import {View, Text, TouchableOpacity} from 'react-native'
import { getStyles } from "../../styles/MainContent.styles";
import { useTheme } from "../../hooks/ThemeContext";

function FolderRow({ folder, onRename, onDelete, onEnter, onStar, onShare, onRestore, isTrashView, onMove }) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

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
                    onShare={() => onShare(folder.id)}
                    onRestore={() => onRestore(folder.id)}
                    isTrashView={isTrashView}
                    onMove={() => onMove(folder)}
                />
            </View>
        </View>
    );
}

export default FolderRow;