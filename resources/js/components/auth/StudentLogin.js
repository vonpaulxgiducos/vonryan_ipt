import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const StudentLogin = () => {
    const [credentials, setCredentials] = useState({ studentId: '', password: '' });
    const navigate = useNavigate();

    const containerStyle = {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#ffffff'
    };

    const cardStyle = {
        background: '#ffffff',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '360px',
        border: '1px solid #e0e0e0'
    };

    const inputStyle = {
        width: '100%',
        padding: '10px',
        marginBottom: '1rem',
        border: '1px solid #e0e0e0',
        borderRadius: '5px',
        fontSize: '0.9rem'
    };

    const buttonStyle = {
        width: '100%',
        padding: '10px',
        background: '#000000',
        color: '#ffffff',
        border: 'none',
        borderRadius: '5px',
        fontSize: '0.9rem',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'background 0.2s ease'
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Add your login logic here
        console.log('Login attempt:', credentials);
        // Temporary navigation - replace with actual auth logic
        navigate('/dashboard/student');
    };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <div className="text-center mb-4">
                    <h2 style={{ 
                        color: '#000000',
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        marginBottom: '1rem'
                    }}>
                        Student Login
                    </h2>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <input
                            type="text"
                            placeholder="Student ID"
                            style={inputStyle}
                            value={credentials.studentId}
                            onChange={(e) => setCredentials({...credentials, studentId: e.target.value})}
                            required
                        />
                    </div>
                    
                    <div className="mb-4">
                        <input
                            type="password"
                            placeholder="Password"
                            style={inputStyle}
                            value={credentials.password}
                            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                            required
                        />
                    </div>
                    
                    <button
                        type="submit"
                        style={buttonStyle}
                        onMouseOver={(e) => e.target.style.background = '#333333'}
                        onMouseOut={(e) => e.target.style.background = '#000000'}
                    >
                        Login
                    </button>
                </form>

                <div className="mt-4 text-center">
                    <Link to="/" style={{ 
                        color: '#666666', 
                        textDecoration: 'none',
                        fontSize: '0.9rem'
                    }}>
                        ← Back
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default StudentLogin;