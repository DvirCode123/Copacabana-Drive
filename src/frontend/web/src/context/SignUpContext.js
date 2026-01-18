import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../services/userService';
import defaultUserImg from '../assets/user_default.jpg';

export const SignUpContext = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        gmail: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});
    const [profileFile, setProfileFile] = useState(null);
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

        if (!formData.firstName.trim()) { newErrors.firstName = "First name is required"; isValid = false; }
        if (!formData.lastName.trim()) { newErrors.lastName = "Last name is required"; isValid = false; }
        if (!formData.gmail.includes('@')) { newErrors.gmail = "Invalid email address"; isValid = false; }
        if (formData.password.length < 8) { newErrors.password = "Must be at least 8 chars"; isValid = false; }
        if (formData.confirmPassword !== formData.password) { newErrors.confirmPassword = "Passwords do not match"; isValid = false; }
        if (!formData.password.split('').some(char => (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z'))) {newErrors.password = "Must contain atleast one letter of the alphabet"; isValid = false;}
        setErrors(newErrors);
        return isValid;
    };

    const convertFileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = (error) => reject(error);
        });
    };

    const getDefaultImageBase64 = async () => {
        try {
            const response = await fetch(defaultUserImg);
            const blob = await response.blob();
            return await convertFileToBase64(blob);
        } catch (error) {
            console.error("Error loading default image", error);
            setToast({ message: "Registration failed. Error loading default image", type: "error" });
            return null;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setToast({ message: '', type: '' });
        setIsSubmitted(true);

        if (validate()) {
            setLoading(true);
            try {
                let base64Image = null;

                if (profileFile) {
                    base64Image = await convertFileToBase64(profileFile);
                } else {
                    base64Image = await getDefaultImageBase64();
                }

                const userData = {
                    userName: formData.gmail.trim(),
                    password: formData.password,
                    firstName: formData.firstName.trim(),
                    lastName: formData.lastName.trim(),
                    image: base64Image
                };

                const response = await userService.register(userData);

                if (response === null || (response && !response.error)) {

                    setToast({ message: "Registration successful! Redirecting...", type: "success" });
                    setTimeout(() => {
                        navigate('/login');
                    }, 2000);
                }
                else {
                    const errorMsg = response?.error || "Registration failed. Username might be taken.";
                    setToast({ message: errorMsg, type: "error" });
                }
            } catch (error) {
                console.error("Registration error:", error);
                setToast({ message: "An error occurred. Please try again.", type: "error" });
            } finally {
                setLoading(false);
            }
        } else {
            setToast({ message: "Please fix the errors in the form.", type: "error" });
        }
    };

    const isFieldValid = (fieldName) => {
        return formData[fieldName] && !errors[fieldName];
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
        setProfileFile,
        closeToast
    };
}

