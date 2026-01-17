import React, { useState } from "react";
import FolderList from "./FolderList";
import FileList from "./FileList";
import ListView from "./ListView";
import Breadcrumbs from './Breadcrumbs'
import FilterBar from '../FilterBar/FilterBar';
import "./MainContent.css";

const EmptyState = () => (
    <div className="empty-state-container"> 
        <i className="bi bi-folder2-open empty-state-icon"></i>
        <h5 className="empty-state-title">No files here</h5>
        <p className="empty-state-text">Start by adding new files or folders</p>
    </div>
);

function MainContent({ folders, files, pathHistory, onNavigatePath, onRename, onDelete, onEdit, onEnterFolder, onStar, onShare, onDownload, onRestore, isTrashView, onMove, onView, filterType, setFilterType, sortOption, setSortOption }) {
    const [viewMode, setViewMode] = useState('grid');

    const hasFolders = folders && folders.length > 0;
    const hasFiles = files && files.length > 0;
    const isEmpty = !hasFolders && !hasFiles;

    const showToolbar = !isEmpty || filterType !== 'all';

    return (
        <div className="main-content">
            <div className="d-flex align-items-center justify-content-between py-2 mb-2">
                <div className="flex-grow-1">
                    <Breadcrumbs 
                        history={pathHistory} 
                        onNavigate={onNavigatePath} 
                    />
                </div>

                <div className="d-flex gap-2">
                    {showToolbar && (
                        <FilterBar 
                            filterType={filterType} 
                            setFilterType={setFilterType} 
                            sortOption={sortOption} 
                            setSortOption={setSortOption} 
                        />
                    )}

                    {showToolbar && (
                    <div className="view-toggle btn-group ms-3" role="group">
                        <button 
                            type="button" 
                            className={`btn btn-sm ${viewMode === 'list' ? 'btn-secondary' : 'btn-outline-secondary'} border-0`}
                            onClick={() => setViewMode('list')}
                            title="List view"
                        >
                            <i className="bi bi-list-ul"></i>
                        </button>
                        <button 
                            type="button" 
                            className={`btn btn-sm ${viewMode === 'grid' ? 'btn-secondary' : 'btn-outline-secondary'} border-0`}
                            onClick={() => setViewMode('grid')}
                            title="Grid view"
                        >
                            <i className="bi bi-grid-fill"></i>
                        </button>
                    </div>
                )}
                </div>
            </div>

            <hr className="section-divider"></hr>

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
                            <h6 className="mb-3 section-title">Folders</h6>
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
                            <h6 className={`mb-3 section-title ${hasFolders ? 'mt-5' : ''}`}>Files</h6>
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

        </div>
    )
}

export default MainContent;