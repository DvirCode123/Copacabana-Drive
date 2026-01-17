import { useState, useEffect } from "react";

export const TextFileContext = (onConfirm, initialData, mode) => {
    const [name, setName] = useState("")
    const [content, setContent] = useState("")
    const [error, setError] = useState("")

    useEffect(() => {
        if ((mode === 'edit' || mode === 'view') && initialData) {
            setContent(initialData.content || "");
            setName(initialData.fileName || "");
        } else {
            setName("");
            setContent("");
        }
    }, [initialData, mode]);

    const handleConfirm = () => {
        if (mode === 'create' && !name.trim()) {
            setError("File name is required");
            return;
        }
        
        onConfirm(
            mode === 'create' ? name.trim() + ".txt" : initialData.id,
            content
        );

        setError("");
    };

    return {
        name, setName,
        content, setContent,
        error, handleConfirm,
        validation : error ? "is-invalid" : ""
    }
}