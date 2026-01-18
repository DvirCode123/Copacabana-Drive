import React from 'react';
import Field from './Field';
import logo from '../../assets/logo/logo_color.png';
import "./sign.css";
import Button from './Button';
import Switch from './Switch';
import Toast from '../Toast/Toast'
import { SignInContext } from '../../context/SignInContext'

/**
 * SignInBox Component.
 * * Renders the user login interface (UI).
 * This component acts as a view layer that delegates all logic, state management, 
 * validation, and API handling to the `SignInContext` custom hook.
 * * Structure:
 * - Displays a card with a split layout (Left: Form, Right: Branding).
 * - Handles email and password inputs with visual validation feedback.
 * - Displays toast notifications for success or error messages.
 */
const SignInBox = ({ action }) => {
    const { 
        formData, 
        loading, 
        toast, 
        handleChange, 
        handleSubmit, 
        isFieldValid, 
        getFieldError,
        closeToast 
    } = SignInContext();

    return (
        <form className='d-flex justify-content-center align-items-center' onSubmit={handleSubmit} noValidate>
            <div className="card p-4" style={{ width: '50%' }}>
                <div className="card-body row">
                    <div className='col-8 d-flex flex-column justify-content-center align-items-center border-end border-secondary-subtle'>
                        <label className='txt title text-center'>Log Into Existing Account</label>
                        <Field type='email' placeholder="Email" name="gmail" value={formData.gmail} onChange={handleChange} error={getFieldError('gmail')} isValid={isFieldValid('gmail')} />
                        <Field type='password' placeholder="Password" name="password" value={formData.password} onChange={handleChange} error={getFieldError('password')} isValid={isFieldValid('password')} />
                    </div>
                    <div className='col-4 d-flex flex-column justify-content-center align-items-center'>
                        <img src={logo} alt="Logo" className='logo-img' />
                        <Button action={loading ? "Logging in..." : action} />
                        <Switch text="Sign Up" oppAction="register" />
                    </div>

                    {toast.message && (
                        <Toast
                            message={toast.message}
                            type={toast.type}
                            onClose={closeToast}
                        />
                    )}
                </div>
            </div>
        </form>
    );
};

export default SignInBox;