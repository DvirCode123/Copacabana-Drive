import React from "react";
import ActionMenu from "./ActionMenu";
import service from "../../services/authService"
import {View, Text, TouchableOpacity, Image, Pressable } from 'react-native'
import { styles } from "./styles";
import blackFolder from '../../assets/blackFolder.png'


function Folder({ folder, onRename, onDelete, onEnter, onStar, onShare, onRestore, isTrashView, onMove }) {
    const handleEnter = () => {
        if (isTrashView) return;
        console.log(folder.id," ", folder.fileName)
        onEnter(folder.id, folder.fileName);
    };

    console.log(onEnter)

    const userId = service.getUserId();

    return (
        <View style={styles.folderCard}>
            <View style={styles.folderHeader}>
                <View style={styles.folderHeaderLeft}>
                    <Image source={blackFolder} style={styles.smallFolderIcon} />
                    <Text style={styles.folderName} numberOfLines={1}>
                        {folder.fileName}
                    </Text>
                </View>
                <TouchableOpacity onPress={(e) => e.stopPropagation()}>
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
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.folderPreviewContainer} onPress={handleEnter} disabled={isTrashView}>
                <Image 
                    source={blackFolder} 
                    style={styles.bigFolderPreview} 
                    resizeMode="contain"
                />
            </TouchableOpacity>
        </View>
    )
}

export default Folder;