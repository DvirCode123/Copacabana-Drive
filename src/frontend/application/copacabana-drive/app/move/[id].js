import { useLocalSearchParams } from "expo-router";
import MovePage from "../../components/Move/Move";

export default function MoveFolder() {
    const params = useLocalSearchParams();

    return (
        <MovePage
            key={params.id}
            folderId={params.id}
            movingItemId={params.movingFileId}
            movingItemName={params.movingFileName}
            movingItemParentId={params.movingFileParentId}
        />
    );
}