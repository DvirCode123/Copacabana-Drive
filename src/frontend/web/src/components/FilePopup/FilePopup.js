import React from 'react';
import PopupWindow from '../PopupWindow/PopupWindow';
import SharePopup from '../Share/SharePopup';
import MovePopup from '../Move/MovePopup';
import TextFilePopup from '../TextFilePopup/TextFilePopup';
import ImageFilePopup from '../ImageFilePopup/ImageFilePopup';

const FilePopup = ({ popup, actions }) => {
    const { popupType, closePopup, selectedFile, tempName, setTempName, sharedUsers } = popup;

    return (
        <>
            {/* Rename Popup */}
            <PopupWindow 
                isOpen={popupType === 'rename'} 
                title="Rename File" 
                confirmText="Save" 
                onCancel={closePopup} 
                onConfirm={() => actions.handleRename(selectedFile?.id, tempName)}
            >
                <input 
                    type="text" 
                    className="form-control" 
                    value={tempName} 
                    onChange={(e) => setTempName(e.target.value)} 
                    autoFocus
                />
            </PopupWindow>

            {/* Delete Popup */}
            <PopupWindow 
                isOpen={popupType === 'delete'} 
                title="Delete Item" 
                confirmText="Delete" 
                onCancel={closePopup} 
                onConfirm={() => actions.handleDelete(selectedFile?.id)}
            >
                <p>Are you sure you want to move this item to trash?</p>
            </PopupWindow>

            {/* Share Popup */}
            <SharePopup
                isOpen={popupType === 'share'}
                file={selectedFile}
                sharedUsers={sharedUsers} 
                onShare={actions.handleShare}
                onUpdatePermission={actions.handleUpdatePermission}
                onDeletePermission={actions.handleDeletePermission}
                onClose={closePopup}
            />

            {/* Move Popup */}
            {popupType === 'move' && selectedFile && (
                <PopupWindow isOpen={true} title={`Move "${selectedFile?.fileName}"`} onCancel={closePopup}>
                    <MovePopup 
                        movingItem={selectedFile} 
                        onConfirm={(targetId) => actions.handleMove(selectedFile, targetId)} 
                    />
                </PopupWindow>
            )}

            {/* Text File Popups */}
            <TextFilePopup
                isOpen={popupType === 'addText'}
                mode="create"
                onClose={closePopup}
                onSave={actions.handleAddTextFile}
            />

            <TextFilePopup
                isOpen={popupType === 'editText'}
                mode="edit"
                initialData={selectedFile}
                onClose={closePopup}
                onSave={actions.handleSaveEdit}
            />

            <TextFilePopup
                isOpen={popupType === 'viewText'}
                mode="view"
                initialData={selectedFile}
                onClose={closePopup}
                onSwitchToEdit={() => popup.setPopupType('editText')}
            />

            <ImageFilePopup
                isOpen={popupType === 'viewImage'}
                file={selectedFile}
                onClose={closePopup}
            />
        </>
    );
};

export default FilePopup;