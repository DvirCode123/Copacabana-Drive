import { View, Text, Image } from 'react-native'
import { useLocalSearchParams } from 'expo-router';
import Topbar from "../../../components/FileBrowser";
import FileBrowser from "../../../components/FileBrowser";

export default function HomePage() {
    const params = useLocalSearchParams();
    return (
        <View style={{flex : 1}}>
            <FileBrowser
                key={params.folderId || 'root'}
                folderId={params.folderId}
                folderName={params.folderName}/>
        </View>
    )
}