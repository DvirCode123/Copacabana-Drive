import React from "react";
import './PopupWindow.css'

function PopupWindow({ isOpen, title, children, onConfirm, onCancel, confirmText = "Confrim" }){
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-box">
                <div className="modal-header">{title}</div>

                <div className="modal-body">
                    {children}
                </div>

                <div className="modal-actions">
                    <button className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                    <button className="btn btn-primary" onClick={onConfirm}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PopupWindow;