import React, {useMemo, useState} from "react";
import FolderList from "./FolderList";
import FileList from "./FileList";
import ListView from "./ListView";
import FilterBar from "./FilterBar";
import {View, Text, ScrollView} from 'react-native'
import { getStyles } from "../../styles/MainContent.styles";
import { useTheme } from "../../hooks/ThemeContext";

/**
 * Component for the Empty State (No files/folders)
 */
const EmptyState = ({ styles }) => (
    <View style={styles.emptyStateContainer}>
        <Text style={styles.emptyStateTitle}>No files here</Text>
        <Text style={styles.emptyStateText}>Start by adding new files or folders</Text>
    </View>
);

/**
 * MainContent Component
 * Renders the View: Folders and Files.
 */
function MainContent({ loc, folders, files, isTrashView, onEnterFolder, onDelete, onStar, onDownload, onRestore, onEdit, onRename, onView, filterType, setFilterType, sortOption, setSortOption}) {
    // Theme
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    // View Mode (grid or list)
    const [viewMode, setViewMode] = useState('grid');

    // Check if empty
    const hasFolders = folders && folders.length > 0;
    const hasFiles = files && files.length > 0;
    const isEmpty = !hasFolders && !hasFiles;

    return (
        <View style={{ flex: 1 }}>
        <ScrollView style={styles.container} contentContainerStyle={styles.mainContent} showsVerticalScrollIndicator={false}>
            {!isEmpty && (
                <FilterBar
                    filterType={filterType}
                    setFilterType={setFilterType}
                    sortOption={sortOption}
                    setSortOption={setSortOption}
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                />
            )}

            {isEmpty && <EmptyState styles={styles} />}

            {!isEmpty && viewMode === 'list' && (
                <ListView
                    folders={folders}
                    files={files}
                    onRename={onRename}
                    onDelete={onDelete}
                    onDownload={onDownload}
                    onEdit={onEdit}
                    onEnter={onEnterFolder}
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
                                onRename={onRename}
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
                                onRename={onRename}
                                onDelete={onDelete}
                                onStar={onStar}
                                onShare={undefined}
                                onDownload={onDownload}
                                onRestore={onRestore}
                                isTrashView={isTrashView}
                                onMove={undefined}
                                onEdit={onEdit}
                                onView={onView}
                            />
                        </>
                    )}
                </>
            )}

        </ScrollView>
        </View>
    )
}

export default MainContent;