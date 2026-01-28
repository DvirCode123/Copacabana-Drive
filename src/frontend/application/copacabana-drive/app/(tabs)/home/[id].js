import {View, Text, Image, SafeAreaView} from 'react-native'
import FileBrowser from '../../../components/FileBrowser';
import { useLocalSearchParams } from 'expo-router';
import {TopbarProvider} from "../../../hooks/useTopbar";
import Topbar from "../../../components/Topbar";
import {useTheme} from "../../../hooks/ThemeContext";

export default function homepage() {
    const { id, folderId, folderName } = useLocalSearchParams();
    const activeId = folderId || id;
    const {theme} = useTheme();

    return (
        <View style={{ flex: 1 }}>
            <FileBrowser
                key={activeId}
                folderId={activeId}
                folderName={folderName}
            />
        </View>
    )
}