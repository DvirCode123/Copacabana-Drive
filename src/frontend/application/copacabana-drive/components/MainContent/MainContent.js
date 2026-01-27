import React, { useState } from "react";
import FolderList from "./FolderList";
import FileList from "./FileList";
import ListView from "./ListView";
import {View, Text, ScrollView} from 'react-native'
import { styles } from "./styles";

const EmptyState = () => (
    <View style={styles.emptyStateContainer}> 
        <Text style={styles.emptyStateTitle}>No files here</Text>
        <Text style={styles.emptyStateText}>Start by adding new files or folders</Text>
    </View>
);

function MainContent({ loc, folders, files, isTrashView, onEnterFolder, onDelete, onStar, onDownload, onRestore}) {
    const [viewMode, setViewMode] = useState('grid');

    const hasFolders = folders && folders.length > 0;
    const hasFiles = files && files.length > 0;
    const isEmpty = !hasFolders && !hasFiles;
    console.log(onEnterFolder)

    return (
        <ScrollView style={styles.container}>
            <View style={styles.divider}/>
            {isEmpty && <EmptyState />}

            {!isEmpty && viewMode === 'list' && (
                <ListView 
                    folders={folders} 
                    files={files} 
                    onRename={undefined}
                    onDelete={onDelete}
                    onDownload={onDownload}
                    onEdit={onEdit}
                    onEnter={onEnterFolder}
                    onView={undefined}
                    onStar={onStar}
                    onShare={undefined}
                    onRestore={onRestore}
                    isTrashView={isTrashView}
                    onMove={undefined}
                />
            )}

            {!isEmpty && viewMode === 'grid' && (
                <>
                    {hasFolders && (
                        <>
                            <Text style={styles.sectionTitle}>Folders</Text>
                            <FolderList 
                                folders={folders} 
                                onRename={undefined} 
                                onDelete={onDelete} 
                                onEnter={onEnterFolder} 
                                onStar={onStar} 
                                onShare={undefined} 
                                onRestore={onRestore} 
                                isTrashView={isTrashView} 
                                onMove={undefined}
                            />
                        </>
                    )}

                    {hasFiles && (
                        <>
                            <Text style={styles.sectionTitle}>Files</Text>
                            <FileList 
                                files={files} 
                                onRename={undefined} 
                                onDelete={onDelete} 
                                onStar={onStar} 
                                onShare={undefined} 
                                onDownload={onDownload} 
                                onRestore={onRestore} 
                                isTrashView={isTrashView} 
                                onMove={undefined} 
                                onEdit={undefined} 
                                onView={undefined}
                            />
                        </>
                    )}
                </>
            )}

        </ScrollView>
    )
}

export default MainContent;