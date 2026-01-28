import { useLocalSearchParams } from 'expo-router';
import MovePage from '../../../components/Move/Move';
import { View } from "react-native";

export default function MoveRoot() {
    const params = useLocalSearchParams();

    return (
        <View style={{ flex: 1 }}>
            <MovePage 
                key="root"
                folderId="0" // נקודת ההתחלה היא תמיד השורש
                movingItemId={params.movingFileId}
                movingItemName={params.movingFileName}
                movingItemParentId={params.movingFileParentId}
            />
        </View>
    );
}