import React, {useMemo} from 'react';
import { TouchableOpacity, View, Text, Image, ScrollView } from "react-native";
import {FileActions} from '../../hooks/FileActions'
import MoveFolderItem from './MoveFolderItem';
import {useNavigation} from '../../hooks/useNavigation'
import { useRouter } from 'expo-router';
import { FileSystemContext } from '../../hooks/FileSystemContext';
import { useMove } from '../../hooks/useMove';

import { getIcon } from "../../utils/IconHelper";

import { useTheme } from '../../hooks/ThemeContext';
import { getStyles } from '../../styles/Move.styles';
import {useSafeAreaInsets} from "react-native-safe-area-context";

function MovePage({ folderId, movingItemId, movingItemName, movingItemParentId }) {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);
    const insets = useSafeAreaInsets();

    const {
        folders, currentFolderId, loading, canMoveHere, destinationName
    } = useMove(movingItemId, movingItemParentId, folderId);

    const router = useRouter();
    const nav = useNavigation(folderId)
    const fs = FileSystemContext(folderId, router);
    const actions = FileActions(nav, fs);
    console.log("move: ", movingItemId, currentFolderId)

    const onMoveConfirm = () => {
        actions.handleMove(movingItemId, currentFolderId, handleCloseAll);
    };

    const handleCloseAll = () => {
        router.dismissAll ? router.dismissAll() : router.replace('/');
        router.dismiss();
    };

    return (
        <View style={[styles.pageWrapper, { paddingTop: insets.top }]}>
            <View style={styles.headerNav}>
                {currentFolderId !== "0" && (
                    <TouchableOpacity onPress={nav.exitFolder} style={styles.backButton}>
                        <Text style={styles.backIcon}>←</Text>
                    </TouchableOpacity>
                )}

                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerSubtitle}>Moving item:</Text>
                    <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 2}}>
                        <Image
                            source={getIcon("file-generic")}
                            style={{width: 16, height: 16, marginRight: 5, tintColor: theme.title}}
                        />
                        <Text style={styles.headerTitle} numberOfLines={1}>
                            {movingItemName}
                        </Text>
                    </View>
                </View>

                <TouchableOpacity onPress={() => router.dismiss()}>
                    <Text style={{color: theme.primary, fontWeight: '600'}}>Cancel</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.foldersList}>
                {loading ? (
                    <Text style={styles.loadingText}>Loading folders...</Text>
                ) : folders.length === 0 ? (
                    <View style={styles.emptyFoldersContainer}>
                        <Image
                            source={getIcon("folder-open")}
                            style={{width: 50, height: 50, tintColor: theme.border, marginBottom: 10}}
                        />
                        <Text style={styles.emptyFoldersText}>
                            No subfolders here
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
                <View style={styles.destinationInfo}>
                    <Text style={styles.destinationLabel}>Current Location:</Text>
                    <Text style={styles.destinationName}>{destinationName}</Text>
                </View>

                <TouchableOpacity
                    style={[styles.confirmBtn, !canMoveHere && styles.disabledBtn]}
                    onPress={onMoveConfirm}
                    disabled={!canMoveHere}
                >
                    <Text style={styles.confirmBtnText}>
                        {canMoveHere ? "Move Here" : "Confirm Move"}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

export default MovePage;