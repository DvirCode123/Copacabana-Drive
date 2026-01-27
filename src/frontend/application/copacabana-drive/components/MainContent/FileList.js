import React from "react";
import File from "./File";
import {View, ScrollView} from 'react-native'
import { styles } from "./styles";


function FileList({ files, onRename, onDelete, onEdit, onStar, onShare, onDownload, onRestore, isTrashView, onMove, onView }) {
    return (
        <View>
            {files.map((file, index) => (
                <File
                    key={index}
                    file={file}
                    onRename={onRename}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    onStar={onStar}
                    onShare={onShare}
                    onDownload={onDownload}
                    onRestore={onRestore}
                    isTrashView={isTrashView}
                    onMove={onMove}
                    onView={onView}
                />
            ))}
        </View>
    );
}

export default FileList;
