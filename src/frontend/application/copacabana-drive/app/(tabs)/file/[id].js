import { View, Text, Image } from 'react-native'
import FileBrowser from '../../../components/FileBrowser';
import { useLocalSearchParams } from 'expo-router';

export default function homepage() {
    const params = useLocalSearchParams();
    return (
        <View style={{flex : 1}}>
            <FileBrowser 
                key={params.folderId || 'root'}
                folderId={params.folderId} folderName={params.folderName}/>
        </View>
    )
}