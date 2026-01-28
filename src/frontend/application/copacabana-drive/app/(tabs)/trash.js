import { View } from 'react-native';
import FileBrowser from '../../components/FileBrowser';
import { useTheme } from '../../hooks/ThemeContext';

export default function TrashPage() {
    const { theme } = useTheme();
    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <FileBrowser folderId="trash" folderName="Trash" />
        </View>
    );
}