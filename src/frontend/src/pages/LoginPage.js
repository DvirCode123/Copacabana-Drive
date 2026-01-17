import React from 'react';
import SignInBox  from '../components/Sign/SignInBox';

const LoginPage = () => {
    return (
        <div className="d-flex justify-content-center align-items-center vh-100 ">
            <SignInBox action="Log In"></SignInBox>
        </div>
    );
};

export default LoginPage;
