import { useLocalSearchParams } from "expo-router";
import MovePage from "../../components/Move/Move";

export default function MoveRoot() {
    const params = useLocalSearchParams();

    return (
        <MovePage
            key="move-root"
            folderId="0"
            movingItemId={params.movingFileId}
            movingItemName={params.movingFileName}
            movingItemParentId={params.movingFileParentId}
        />
    )
}