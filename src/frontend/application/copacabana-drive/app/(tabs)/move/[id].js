import MovePage from '../../../components/Move/Move';
import {View} from "react-native";
import { useLocalSearchParams } from 'expo-router';

export default function move() {
    const params = useLocalSearchParams();
    const currentId = params.id; 
    console.log("Page ID check:", currentId); 
    console.log("All Params:", params);
    console.log("page: ", params.folderId, params.movingFileId, params.movingFileName, params.movingFileParentId)
    return (
        <View style={{flex : 1}}>
            <MovePage
                key={params.folderId || 'root'}
                folderId={params.folderId} movingItemId={params.movingFileId} movingItemName={params.movingFileName} movingItemParentId={params.movingFileParentId}/>
        </View>
    )
}