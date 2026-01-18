import React from 'react';
import Field from './Field';
import ProfilePic from './ProfilePic';
import logo from '../../assets/logo/logo_color.png';
import "./sign.css";
import Button from './Button';
import Switch from './Switch';
import Toast from '../Toast/Toast'
import { SignUpContext } from '../../context/SignUpContext';

const SignUpBox = ({ action }) => {
    const {
        formData,
        loading,
        toast,
        handleChange,
        handleSubmit,
        isFieldValid,
        setProfileFile,
        getFieldError,
        closeToast
    } = SignUpContext();

    return (
        <form className='d-flex justify-content-center align-items-center' onSubmit={handleSubmit} noValidate>
            <div className="card p-4" style={{ width: '70%' }}>
                <div className="card-body row">
                    <div className='col-8 border-end border-secondary-subtle'>
                        <label className='txt title d-flex justify-content-center align-items-center'>Create New Account</label>
                        <ProfilePic onFileSelect={(file) => setProfileFile(file)} />

                        <div className="d-flex gap-3 justify-content-center align-items-center">
                            <Field type='text' placeholder="First Name" name="firstName" value={formData.firstName} onChange={handleChange} error={getFieldError('firstName')} isValid={isFieldValid('firstName')} />
                            <Field type='text' placeholder="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} error={getFieldError('lastName')} isValid={isFieldValid('lastName')} />
                        </div>

                        <Field type='email' placeholder="Email" name="gmail" value={formData.gmail} onChange={handleChange} error={getFieldError('gmail')} isValid={isFieldValid('gmail')} />
                        <div className="mb-2">
                            <Field type='password' placeholder="Password" name="password" value={formData.password} onChange={handleChange} error={getFieldError('password')} isValid={isFieldValid('password')} />
                            <small className="text-muted d-block mt-1" style={{ fontSize: '0.75rem', paddingLeft: '5px' }}>
                                * Must be at least 8 chars & include 1 English letter
                            </small>
                        </div>
                        <Field type='password' placeholder="Confirm Password" name="confirmPassword" value={getFieldError('confirmPassword')} onChange={handleChange} error={getFieldError('confirmPassword')} isValid={isFieldValid('confirmPassword')} />
                    </div>
                    <div className='col-4 d-flex flex-column justify-content-center align-items-center'>
                        <img src={logo} alt="Logo" className='logo-img' />
                        <Button action={loading ? "Registering..." : action} />
                        <Switch text="Already have an account?" oppAction="login" />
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

export default SignUpBox;