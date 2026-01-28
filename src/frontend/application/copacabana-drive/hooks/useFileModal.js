import { useState } from 'react';

export const useFileModal = () => {
    const [isVisible, setIsVisible] = useState(false);

    const [modalConfig, setModalConfig] = useState({
        type: 'input', // 'input' | 'confirmation'
        title: '',
        message: '',
        defaultValue: '',
        placeholder: '',
        confirmText: 'Save',
        confirmColor: null,
        onConfirm: () => {},
    })

    /**
     * Open the modal with the given configuration.
     * @param config
     */
    const showModal = (config) => {
        setModalConfig({
            type: 'input',
            confirmText: 'Save',
            confirmColor: null,
            ...config
        });
        setIsVisible(true);
    }

    const closeModal = () => {
        setIsVisible(false);

        setTimeout(() => {
            setModalConfig({title: '', onConfirm: () => {}})
        }, 300)
    }

    return {
        isVisible,
        modalConfig,
        showModal,
        closeModal,
    }
}