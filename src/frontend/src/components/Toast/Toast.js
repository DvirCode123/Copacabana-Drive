import React, { useEffect, useState } from 'react';
import './Toast.css';

const Toast = ({ message, type, onClose }) => {
    const [isExiting, setIsExiting] = useState(false);
    
    useEffect(() => {
        const exitTimer = setTimeout(() => {
            setIsExiting(true);
        }, 2700);

        const removeTimer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => {
            clearTimeout(exitTimer);
            clearTimeout(removeTimer);
        };
    }, [onClose]);

    if (!message) return null;

    return (
        <div className={`toast-container toast-${type} ${isExiting ? 'slide-out' : 'slide-in'}`}>
            {message}
        </div>
    );
};

export default Toast;