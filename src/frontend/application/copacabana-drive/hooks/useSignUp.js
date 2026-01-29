import { useState } from 'react';
import { useRouter } from "expo-router";
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from "expo-image-picker";
import { userService } from "../services/userService";
import { Asset } from 'expo-asset';

/**
 * Custom hook to manage sign-up form state and validation.
 * @returns {{formData: {firstName: string, lastName: string, email: string, password: string, confirmPassword: string}, errors: {}, loading: boolean, imageUri: unknown, handleChange: handleChange, handleSubmit: (function(): Promise<void>)|*, pickImage: (function(): Promise<void>)|*}}
 */
export function useSignUp() {
    // Router instance for page navigation.
    const router = useRouter();

    // State for storing form data and errors.
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    // State for storing form errors.
    const [errors, setErrors] = useState({});

    // State for storing image data.
    const [imageUri, setImageUri] = useState(null);
    const [imageBase64, setImageBase64] = useState(null);

    // State for loading indicator.
    const [loading, setLoading] = useState(false);

    /**
     * Updates the form data state and resets specific field errors if applicable.
     * @param name - The name of the form field being updated.
     * @param value - The new value for the form field.
     */
    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
        if (errors.general) {
            setErrors(prev => ({ ...prev, general: null }));
        }
    }

    /**
     * check if all the fields are valid
     * @returns {boolean} - True if all fields are valid, false otherwise.
     */
    const validate = () => {
        const newErrors = {};
        let isValid = true;

        if (!formData.firstName.trim()) { newErrors.firstName = "First name is required"; isValid = false; }
        if (!formData.lastName.trim()) { newErrors.lastName = "Last name is required"; isValid = false; }
        if (!isValidGmail(formData.email.trim())) { newErrors.email = "Invalid email address"; isValid = false; }
        if (formData.password.length < 8) { newErrors.password = "Must be at least 8 chars"; isValid = false; }
        if (formData.confirmPassword !== formData.password) { newErrors.confirmPassword = "Passwords do not match"; isValid = false; }
        if (!formData.password.split('').some(char => (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z'))) {newErrors.password = "Must contain at least one letter of the alphabet"; isValid = false;}
        setErrors(newErrors);
        return isValid;
    }

    const isValidGmail = (email) => {

        if (!email || email.includes(' ')) return false;
        const atIndex = email.indexOf('@');
        const lastAtIndex = email.lastIndexOf('@');

        if (atIndex <= 0 || atIndex !== lastAtIndex) return false;
        const domain = email.slice(atIndex + 1).toLowerCase();


        const validGmailDomains = [
        'gmail.com',
        'googlemail.com',
        'gmail.co.il',
        'gmail.co.uk',
        'gmail.fr',
        'gmail.de'
        ];
        return validGmailDomains.includes(domain);
};

    /**
     * Pick an image from the device's photo library using 'ImagePicker.launchImageLibraryAsync' of expo-image-picker.
     * @returns {Promise<void>} - Promise that resolves when the image is picked or is canceled.
     */
    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
            base64: true,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
            setImageBase64(`data:image/jpeg;base64,${result.assets[0].base64}`);
        }
    };

    /**
     * Get the base64 representation of the default user image which stores at assets/user_default.jpg.
     * @returns {Promise<null|string>} - Promise that resolves to the base64 string of the image or null if an error occurs.
     */
    const getDefaultImageBase64 = async () => {
        try {
            const asset = Asset.fromModule(require('../assets/user_default.jpg'));
            await asset.downloadAsync()

            const base64 = await FileSystem.readAsStringAsync(asset.localUri, {
                encoding: 'base64'
            })

            return `data:image/jpeg;base64,${base64}`;
        } catch (error) {
            console.error("Error loading default image", error);
            setErrors({ general: "Registration failed. Error loading default image" });
            return null;
        }
    }

    /**
     * handle form submission. call to the server to register the user.
     * @returns {Promise<void>} - Promise that resolves when the form is submitted successfully or an error occurs.
     */
    const handleSubmit = async () => {
        if (validate()) {
            setLoading(true)
            try {
                // if a user has picked an image, use it, otherwise use the default image
                let finalImage = imageBase64;
                if (!finalImage) {
                    finalImage = await getDefaultImageBase64();
                }

                // prepare user data to be sent to the server
                const userData = {
                    userName: formData.email.trim(),
                    password: formData.password,
                    firstName: formData.firstName.trim(),
                    lastName: formData.lastName.trim(),
                    image: finalImage
                };

                // call the server to register the user
                const response = await userService.register(userData);

                if (response === null || (response && !response.error)) {
                    router.replace('/login');
                } else {
                    const errorMsg = response?.error || "Registration failed. Username might be taken.";
                    setErrors({ general: errorMsg });
                }
            } catch (error) {
                const errorMsg = error?.response?.data?.error || "An error occurred. Please try again.";
                setErrors({ general: errorMsg });
                console.error("Registration error:", error);
            } finally {
                setLoading(false);
            }
        }
    }

    return {
        formData,
        errors,
        loading,
        imageUri,
        handleChange,
        handleSubmit,
        pickImage
    }
}