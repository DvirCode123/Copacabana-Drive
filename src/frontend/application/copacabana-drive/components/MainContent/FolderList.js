import React from "react";
import Folder from "./Folder";
import {View, ScrollView} from 'react-native'
import { styles } from "./styles";

function FolderList({ folders, onRename, onDelete, onEnterFolder, onStar, onShare, onRestore, isTrashView, onMove }) {
    return (
        <View style={styles.folderGrid}>
            {folders.map((folder, index) => (
                <View key={index} style={styles.folderItem}>
                    <Folder folder={folder} onRename={onRename} onDelete={onDelete} onEnter={onEnterFolder} onStar={onStar} onShare={onShare} onRestore={onRestore} isTrashView={isTrashView} onMove={onMove} />
                </View>
            ))}
        </View>
    );
}

export default FolderList;

