import {View} from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import MainContent from './MainContent/MainContent';
import { useTheme } from "../hooks/ThemeContext";
import { useMemo, useEffect } from "react";
import { getStyles } from "../styles/FileBrowser.styles";

import { useNavigation } from '../hooks/useNavigation';
import { FileSystemContext } from '../hooks/FileSystemContext';
import { FileActions } from '../hooks/FileActions';
import { useTopbar } from '../hooks/useTopbar';

const FileBrowser = ({folderId, folderName}) => {

    const insets = useSafeAreaInsets();
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);
    const router = useRouter(); 

    const nav = useNavigation(folderId)
    const fs = FileSystemContext(folderId, router); 
    const actions = FileActions(nav, fs);
    const { searchTerm } = useTopbar();

    useEffect(() => {
        actions.handleSearch(searchTerm);
    }, [searchTerm]);

    return (
        <View style={[ { paddingTop: insets.top, paddingBottom: insets.bottom, flex:1} ]}>
            <View style={styles.container}>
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
                    onMove={nav.enterMoveFolder}
                    onDelete={actions.handleDelete}
                    onStar={actions.toggleStar}
                    onDownload={actions.handleDownload}
                    onRestore={actions.handleRestore}
                />
          </View>
        </View>
    )

};

export default FileBrowser;