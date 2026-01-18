import React from "react";
import File from "./File";
import "./MainContent.css";

function FileList({ files, onRename, onDelete, onEdit, onStar, onShare, onDownload, onRestore, isTrashView, onMove, onView }) {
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
                </tbody>
            </table>
        </div>
    );
}

export default FileList;
