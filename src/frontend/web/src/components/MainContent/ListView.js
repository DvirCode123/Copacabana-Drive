import React from 'react';
import FolderRow from './FolderRow';
import File from './File';

const ListView = ({ folders, files, onRename, onDelete, onEnter, onStar, onShare, onRestore, onMove, isTrashView, onDownload, onEdit, onView }) => {
    return (
        <div className="table-responsive">
            <table className="table table-hover custom-table">
                <thead>
                    <tr>
                        <th scope="col" style={{ width: '40%' }}>Name</th>
                        <th scope="col">Owner</th>
                        <th scope="col">Last Edited</th>
                        <th scope="col">Details</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Render Folders */}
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

                    {/* Render Files */}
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
                </tbody>
            </table>
        </div>
    );
}

export default ListView