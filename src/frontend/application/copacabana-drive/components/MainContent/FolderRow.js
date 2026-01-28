import React, {useMemo} from "react";
import ActionMenu from "./ActionMenu";
import { formatDate } from "../../utils/DateUtils";
import UserDisplay from "./UserDisplay";
import service from "../../services/authService"
import {View, Text, TouchableOpacity, Image} from 'react-native'
import { getStyles } from "../../styles/MainContent.styles";
import { useTheme } from "../../hooks/ThemeContext";
import { getIcon } from "../../utils/IconHelper";

function FolderRow({ folder, onRename, onDelete, onEnter, onStar, onShare, onRestore, isTrashView, onMove }) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const handleEnter = () => {
        if (isTrashView) return;
        onEnter(folder.id, folder.fileName);
    };

    const userId = service.getUserId();

    return (
        <TouchableOpacity
            style={styles.fileRow}
            onPress={handleEnter}
            disabled={isTrashView}
        >
            <View style={styles.fileIconContainer}>
                <Image
                    source={getIcon('folder-fill')}
                    style={[styles.fileIconSmall, { tintColor: theme.primary }]}
                />
            </View>

            <View style={styles.fileInfo}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text style={[styles.fileName, isTrashView && styles.textMuted]} numberOfLines={1}>
                        {folder.fileName}
                    </Text>
                </View>

                <View style={styles.fileDetails}>
                    <Text style={styles.fileMetaText}>
                        {folder.lastUpdated ? formatDate(folder.lastUpdated) : "-"} •
                    </Text>
                    <View style={{marginLeft: 5, transform: [{scale: 0.75}]}}>
                        <UserDisplay userId={folder.hostId || folder.userId} />
                    </View>
                </View>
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
        </TouchableOpacity>
    );
}

export default FolderRow;