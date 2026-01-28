import { useState } from "react";
import { useRouter } from "expo-router";
import { userService } from "../services/userService";
import { useToast } from '../hooks/ToastContext';
import { useAuth } from '../hooks/AuthContext';

/**
 * Custom hook to manage sign-in form state and validation.
 */
export function useSignIn() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [formData, setFormData] = useState({
      email: '',
      password: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  /**
   * Updates the form data state and resets specific field errors if applicable.
   * @param {string} name - The name of the form field being updated.
   * @param {*} value - The new value for the form field.
   */
  const handleChange = (name, value) => {
      setFormData({ ...formData, [name]: value });
      if (errors[name]) {
          setErrors(prev => ({ ...prev, [name]: null }));
      }
  }

  /**
   * Check if all the fields are valid.
   * @returns {boolean} - True if all fields are valid, false otherwise.
   */
  const validate = () => {
      const newErrors = {};
      let isValid = true;

      if (!formData.email.includes('@')) { newErrors.email = "Invalid email address"; isValid = false;}
      if (!formData.password) { newErrors.password = "Password is required"; isValid = false;}

      setErrors(newErrors);
      return isValid;
  }

  /**
   * Handles form submission.
   * @returns {Promise<void>}
   */
  const handleSubmit = async () => {
      if (validate()) {
          setLoading(true);
          try {
              const response = await userService.login(formData.email, formData.password);

              if (response && response.token) {
                  showToast("Login successful");
                  await signIn(response.token);
              } else {
                  const errorMsg = response?.error || "Login failed. Incorrect username or password.";
                  setErrors({general: errorMsg});
              }
          } catch (error) {
              showToast("Login failed", "error");
              setErrors({ general: "An error occurred. Please try again." });
          } finally {
              setLoading(false);
          }
      }
  }

  return {
      formData,
      errors,
      loading,
      handleChange,
      handleSubmit
  }
}