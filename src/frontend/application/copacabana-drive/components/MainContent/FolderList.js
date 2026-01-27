import React, {useMemo} from "react";
import Folder from "./Folder";
import {View, ScrollView} from 'react-native'
import { getStyles } from "../../styles/MainContent.styles";
import { useTheme } from "../../hooks/ThemeContext";

function FolderList({ folders, onRename, onDelete, onEnter, onStar, onShare, onRestore, isTrashView, onMove }) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    return (
        <View style={styles.folderGrid}>
            {folders.map((folder, index) => (
                <View key={index} style={styles.folderItem}>
                    <Folder
                        folder={folder}
                        onRename={onRename}
                        onDelete={onDelete}
                        onEnter={onEnter}
                        onStar={onStar}
                        onShare={onShare}
                        onRestore={onRestore}
                        isTrashView={isTrashView}
                        onMove={onMove} />
                </View>
            ))}
        </View>
    );
}

export default FolderList;

