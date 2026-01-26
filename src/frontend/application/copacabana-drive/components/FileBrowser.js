import * as DocumentPicker from 'expo-document-picker';
import {SafeAreaViewBase, View} from "react-native";
import { useRouter } from 'expo-router';

import MainContent from '../MainContent/MainContent';
import { useTheme } from "../hooks/ThemeContext";
import { useMemo } from "react";
import { getStyles } from "../styles/FileBrowser.styles";

import { NavigationContext } from '../hooks/useNavigation';
import { FileSystemContext } from '../hooks/FileSystemContext';
import { FileActions } from '../hooks/FileActions';

const FileBrowser = (folderId) => {

  const { theme } = useTheme();
  const styles = useMemo(() => getStyles(theme), [theme]);

    const [isDarkMode, setIsDarkMode] = useState(false);
    const router = useRouter(); 

    const nav = NavigationContext.useNavigate(folderId); 
    const fs = FileSystemContext(nav.currentFolderId, router); 
    const actions = FileActions(nav, fs);

    
    <SafeAreaViewBase style={[styles.container]}>
        <View style={styles.content}>
            <MainContent
                folders={fs.folders}
                    files={fs.files}
                    path={nav.pageTitle}
                    pathHistory={nav.pathHistory}
                    isTrashView={nav.path === 'trash'}

                    // Navegaite
                    onNavigatePath={nav.navigateToBreadcrumb}
                    onEnterFolder={nav.enterFolder}

                    // UI Actions
                    onRename={popup.openRename}
                    onDelete={popup.openDelete}
                    onMove={popup.openMove}
                    onEdit={actions.handleOpenEdit}
                    onView={actions.handleOpenView}
                    onShare={actions.openShare}

                    // Logic Actions
                    onStar={actions.toggleStar}
                    onDownload={actions.handleDownload}
                    onRestore={actions.handleRestore}
                />
          </View>
        </SafeAreaViewBase>

};

export default FileBrowser;