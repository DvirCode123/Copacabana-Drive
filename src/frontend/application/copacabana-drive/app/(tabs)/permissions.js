import { View } from 'react-native';
import SharePage from '../../components/Share/PageScreen';
import { useTheme } from '../../hooks/ThemeContext';
import { useLocalSearchParams } from 'expo-router';

export default function PermissionsManager(){ 
    const { fileId } = useLocalSearchParams();
    const { theme } = useTheme();
    console.log("page:", fileId)
    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <SharePage fileId={fileId} />
        </View>
    );
}