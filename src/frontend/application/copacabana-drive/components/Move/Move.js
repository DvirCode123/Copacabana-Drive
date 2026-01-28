import React from 'react';
import { TouchableOpacity, View, Text, Image, ScrollView } from "react-native";
import {FileActions} from '../../hooks/FileActions'
import MoveFolderItem from './MoveFolderItem';
import { styles } from './styles';
import blackFolder from '../../assets/blackFolder.png';
import {useNavigation} from '../../hooks/useNavigation'
import { useRouter } from 'expo-router';
import { FileSystemContext } from '../../hooks/FileSystemContext';
import { MoveContext } from '../../hooks/moveContext';

function MovePage({ folderId, movingItemId, movingItemName, movingItemParentId }) {
    const { 
        folders, currentFolderId, loading, canMoveHere
    } = MoveContext( movingItemId, movingItemParentId, folderId);

    const router = useRouter(); 
    const nav = useNavigation(folderId)
    const fs = FileSystemContext(folderId, router); 
    const actions = FileActions(nav, fs);
    console.log("move: ", movingItemId, currentFolderId)

    return (
        <View style={styles.pageWrapper}>
            <View style={styles.headerNav}>
                {currentFolderId !== "0" && (
                    <TouchableOpacity onPress={nav.exitFolder} style={styles.backButton}>
                        <Text style={styles.backIcon}>←</Text>
                    </TouchableOpacity>
                )}
                <View style={styles.selectedItemBar}>
                    <Text style={styles.infoLabel}>Move to:</Text>
                    <View style={styles.itemRow}>
                        <Image source={blackFolder} style={styles.itemIcon} />
                        <Text style={styles.itemName}>{movingItemName}</Text>
                    </View>
                </View>
            </View>

            <ScrollView style={styles.foldersList}>
                {loading ? (
                    <Text style={styles.loadingText}>Loading...</Text>
                ) : folders.length === 0 ? (
                    <View style={styles.emptyFoldersContainer}> 
                        <Text style={styles.emptyFoldersText}>
                            No subfolders available
                        </Text>
                    </View>
                ) : (
                    folders.map(folder => (
                        <MoveFolderItem 
                            key={folder.id}
                            folder={folder} 
                            onNavigate={nav.enterMoveFolder} 
                            movingFileId={movingItemId}
                            movingFileName={movingItemName}
                            movingFileParentId={movingItemParentId}
                        />
                    ))
                )}
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.confirmBtn, !canMoveHere && styles.disabledBtn]}
                    onPress={() => actions.handleMove(movingItemId, currentFolderId)}
                    disabled={!canMoveHere}
                >
                    <Text style={styles.confirmBtnText}>
                        {!canMoveHere ? "Already here" : "Move Here"}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default MovePage;