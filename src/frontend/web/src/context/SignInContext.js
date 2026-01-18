import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../services/userService';

export const SignInContext = () => {
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        gmail: '',
        password: ''
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState({ message: '', type: '' });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const validate = () => {
        const newErrors = {};
        let isValid = true;
        
        if (!formData.gmail.includes('@')) { 
            newErrors.gmail = "Invalid email address"; 
            isValid = false; 
        }
        if (!formData.password) { 
            newErrors.password = "Password is required"; 
            isValid = false; 
        }
        
        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setToast({ message: '', type: '' });

        if (validate()) {
            setLoading(true);
            try {
                const response = await userService.login(formData.gmail, formData.password);

                if (response && response.token) {
                    setToast({ message: "Login successful! Redirecting...", type: "success" });
                    setTimeout(() => {
                        navigate('/drive');
                    }, 1500);
                } else {
                    const errorMsg = response?.error || "Login failed. Incorrect username or password.";
                    setToast({ message: errorMsg, type: "error" });
                }
            } catch (error) {
                console.error("Login Error:", error);
                setToast({ message: "An error occurred. Please try again.", type: "error" });
            } finally {
                setLoading(false);
            }
        } else {
            setToast({ message: "Please fix the errors above.", type: "error" });
        }
    };

    const isFieldValid = (fieldName) => {
        return isSubmitted && formData[fieldName] && !errors[fieldName];
    };
    const getFieldError = (fieldName) => {
        return isSubmitted ? errors[fieldName] : null;
    };
    const closeToast = () => setToast({ message: '', type: '' });

    return {
        formData,
        errors: isSubmitted ? errors : {},
        loading,
        toast,
        handleChange,
        handleSubmit,
        isFieldValid,
        getFieldError,
        closeToast
    };
}

