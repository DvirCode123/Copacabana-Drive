import { createContext, useState, useContext, useCallback, useRef } from 'react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
    const [toastConfig, setToastConfig] = useState({
        visible: false,
        message: '',
        type: 'success', // 'success' | 'error'
    });

    const timerRef = useRef(null);

    const showToast = useCallback((message, type = 'success', duration = 3000) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setToastConfig({visible: true, message, type});

        timerRef.current = setTimeout(() => {
            hideToast();
        }, duration);
    }, [])

    const hideToast = useCallback(() => {
        setToastConfig(prev => ({...prev, visible: false}))
    },[])

    return (
        <ToastContext.Provider value={{toastConfig, showToast, hideToast}}>
            {children}
        </ToastContext.Provider>
    )
}