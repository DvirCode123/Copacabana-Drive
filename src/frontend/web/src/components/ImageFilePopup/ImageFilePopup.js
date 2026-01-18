import React from "react";
import PopupWindow from "../PopupWindow/PopupWindow";
import "./ImageFilePopup.css";

function ImageFilePopup({ isOpen, file, onClose }) {
    if (!isOpen || !file) return null

    let imageSrc = "";

    if (file.content) {
        if (file.content.startsWith("data:")) {
            imageSrc = file.content;
        } else {
            let mime = file.mimType || "png"; 
            
            if (mime === "jpg") mime = "jpeg";
            if (mime === "svg") mime = "svg+xml";
            
            if (!mime.startsWith("image/")) {
                mime = `image/${mime}`;
            }

            imageSrc = `data:${mime};base64,${file.content}`;
        }
    }

    return (
        <PopupWindow
            isOpen={isOpen}
            title={file.fileName}
            onCancel={onClose}
            size="lg"
        >
            <div className="d-flex justify-content-center align-items-center bg-light p-2 rounded">
                <img
                    src={imageSrc}
                    alt={file.fileName}
                    className="img-fluid preview-image"
                />
            </div> 
        </PopupWindow>

    )
}

export default ImageFilePopup