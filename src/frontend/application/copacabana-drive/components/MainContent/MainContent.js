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

function MainContent({ folders, files, onRename, onDelete, onEdit, onEnterFolder, onStar, onShare, onDownload, onRestore, isTrashView, onMove, onView, filterType, setFilterType, sortOption, setSortOption }) {
    const [viewMode, setViewMode] = useState('grid');

    const hasFolders = folders && folders.length > 0;
    const hasFiles = files && files.length > 0;
    const isEmpty = !hasFolders && !hasFiles;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.divider}/>
            {isEmpty && <EmptyState />}

            {!isEmpty && viewMode === 'list' && (
                <ListView 
                    folders={folders} 
                    files={files} 
                    onRename={onRename}
                    onDelete={onDelete}
                    onDownload={onDownload}
                    onEdit={onEdit}
                    onEnter={onEnterFolder}
                    onView={onView}
                    onStar={onStar}
                    onShare={onShare}
                    onRestore={onRestore}
                    isTrashView={isTrashView}
                    onMove={onMove}
                />
            )}

            {!isEmpty && viewMode === 'grid' && (
                <>
                    {hasFolders && (
                        <>
                            <Text style={styles.sectionTitle}>Folders</Text>
                            <FolderList 
                                folders={folders} 
                                onRename={onRename} 
                                onDelete={onDelete} 
                                onEnterFolder={onEnterFolder} 
                                onStar={onStar} 
                                onShare={onShare} 
                                onRestore={onRestore} 
                                isTrashView={isTrashView} 
                                onMove={onMove}
                            />
                        </>
                    )}

                    {hasFiles && (
                        <>
                            <Text style={styles.sectionTitle}>Files</Text>
                            <FileList 
                                files={files} 
                                onRename={onRename} 
                                onDelete={onDelete} 
                                onStar={onStar} 
                                onShare={onShare} 
                                onDownload={onDownload} 
                                onRestore={onRestore} 
                                isTrashView={isTrashView} 
                                onMove={onMove} 
                                onEdit={onEdit} 
                                onView={onView}
                            />
                        </>
                    )}
                </>
            )}

        </ScrollView>
    )
}

export default MainContent;