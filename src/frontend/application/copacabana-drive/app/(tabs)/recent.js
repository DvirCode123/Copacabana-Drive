import { View } from 'react-native';
import FileBrowser from '../../components/FileBrowser';
import { useTheme } from '../../hooks/ThemeContext';

export default function RecentPage() {
    const { theme } = useTheme();
    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <FileBrowser folderId="recent" folderName="Recent Files" />
        </View>
    );
}