import {View} from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import MainContent from './MainContent/MainContent';
import { useTheme } from "../hooks/ThemeContext";
import { useMemo } from "react";
import { getStyles } from "../styles/FileBrowser.styles";

import { useNavigation } from '../hooks/useNavigation';
import { FileSystemContext } from '../hooks/FileSystemContext';
import { FileActions } from '../hooks/FileActions';
import { TopbarProvider } from "../hooks/useTopbar";

/**
 * FileBrowser Component
 * The main container for browsing files and folders.
 * Handles layout, theme, and integrates the logic hooks.
 */
const FileBrowser = ({folderId, folderName}) => {
    // Insets for the safe area at the bottom of the screen
    const insets = useSafeAreaInsets();

    // Dark or light mode
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    // Router for navigation
    const router = useRouter();

    const nav = useNavigation(folderId)
    const fs = FileSystemContext(folderId, router); 
    const actions = FileActions(nav, fs);

    return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
        <TopbarProvider onSearch={actions.handleSearch}>
            <View style={[styles.container, { paddingBottom: insets.bottom }]}>
                <MainContent
                    loc = {folderName}
                    folders={fs.folders}
                    files={fs.files}
                    isTrashView={nav.path === 'trash'}
                    onEnterFolder={nav.enterFolder}

                    // UI Actions
                    //onEdit={actions.handleOpenEdit}
                    //onView={actions.handleOpenView}
                    //onShare={actions.openShare}

                    // Logic Actions
                    onDelete={actions.handleDelete}
                    onStar={actions.toggleStar}
                    onDownload={actions.handleDownload}
                    onRestore={actions.handleRestore}
                />
            </View>
        </TopbarProvider>
    </View>
    )
};

export default FileBrowser;