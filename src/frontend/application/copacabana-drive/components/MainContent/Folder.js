import React, {useMemo} from "react";
import ActionMenu from "./ActionMenu";
import service from "../../services/authService"
import {View, Text, TouchableOpacity, Image, Pressable } from 'react-native'
import { getStyles } from "../../styles/MainContent.styles";
import { useTheme } from "../../hooks/ThemeContext";
import { getIcon } from "../../utils/IconHelper";


function Folder({ folder, onRename, onDelete, onEnter, onStar, onShare, onRestore, isTrashView, onMove }) {
    // Theme and Styles
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    // Function for entering into the folder
    const handleEnter = () => {
        if (isTrashView) return;
        onEnter(folder.id, folder.fileName);
    };

    const userId = service.getUserId();

    return (
        <TouchableOpacity
            style={styles.folderCard}
            onPress={handleEnter}
            disabled={isTrashView}
            activeOpacity={0.7}
        >
            <View style={styles.folderHeader}>
                <Image
                    source={getIcon("folder-fill")}
                    style={[styles.folderIcon]}
                    resizeMode="contain"
                />
                <ActionMenu
                    type="folder"
                    onRename={() => onRename(folder)}
                    onDelete={() => onDelete(folder.id)}
                    onStar={() => onStar(folder)}
                    isStarred={folder.starred && folder.starred.includes(userId)}
                    onShare={() => onShare(folder.id)}
                    onRestore={() => onRestore(folder.id)}
                    isTrashView={isTrashView}
                    onMove={() => onMove(folder)}
                />
            </View>
            <View style={styles.folderFooter}>
                <Text style={styles.folderName} numberOfLines={1}>
                    {folder.fileName}
                </Text>
                <Text style={styles.folderInfo}>Folder</Text>
            </View>
        </TouchableOpacity>
    )
}

export default Folder;