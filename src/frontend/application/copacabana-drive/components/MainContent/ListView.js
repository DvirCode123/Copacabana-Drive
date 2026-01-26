import React from 'react';
import FolderRow from './FolderRow';
import File from './File';
import {View} from 'react-native'

const ListView = ({ folders, files, onRename, onDelete, onEnter, onStar, onShare, onRestore, onMove, isTrashView, onDownload, onEdit, onView }) => {
    return (
        <View>
            {folders.map((folder, index) => (
                <FolderRow
                    key={`folder-${index}`}
                    folder={folder}
                    onRename={onRename}
                    onDelete={onDelete}
                    onEnter={onEnter}
                    onStar={onStar}
                    onShare={onShare}
                    onRestore={onRestore}
                    isTrashView={isTrashView}
                    onMove={onMove}
                />
            ))}
            {files.map((file, index) => (
                <File
                    key={`file-${index}`}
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

export default ListView