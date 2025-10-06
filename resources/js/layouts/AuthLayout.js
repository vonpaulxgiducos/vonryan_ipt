import React from 'react';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';
import './auth.css';

const AuthLayout = ({ children }) => {
    return (
        <div className="auth-layout">
            <Navbar />
            <div className="auth-content">
                {children}
            </div>
            <Footer />
        </div>
    );
};

export default AuthLayout;