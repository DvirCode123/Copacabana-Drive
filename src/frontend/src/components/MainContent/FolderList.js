import React from "react";
import Folder from "./Folder";
import "./MainContent.css";

function FolderList({ folders, onRename, onDelete, onEnterFolder, onStar, onShare, onRestore, isTrashView, onMove }) {
    return (
        <div className="row g-2 row-cols-2 row-cols-md-4 row-cols-xl-6 mb-4">
            {folders.map((folder, index) => (
                <div className="col" key={index}>
                    <Folder folder={folder} onRename={onRename} onDelete={onDelete} onEnter={onEnterFolder} onStar={onStar} onShare={onShare} onRestore={onRestore} isTrashView={isTrashView} onMove={onMove} />
                </div>
            ))}
        </div>
    );
}

export default FolderList;

