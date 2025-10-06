import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const AuthSelection = () => {
    const [credentials, setCredentials] = useState({ studentId: '', password: '' });
    const navigate = useNavigate();

    const containerStyle = {
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#ffffff'
    };

    const cardStyle = {
        background: '#ffffff',
        padding: '2.5rem',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center',
        border: '1px solid #e0e0e0'
    };

    const titleStyle = {
        color: '#000000',
        marginBottom: '1rem',
        fontWeight: '600',
        fontSize: '1.8rem'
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
        padding: '12px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontWeight: '500',
        fontSize: '0.9rem',
        transition: 'all 0.3s ease',
        marginBottom: '1rem'
    };

    const dividerStyle = {
        margin: '1.5rem 0',
        display: 'flex',
        alignItems: 'center',
        textAlign: 'center',
        color: '#666666'
    };

    const lineStyle = {
        flex: '1',
        height: '1px',
        background: '#e0e0e0'
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Add your login logic here
        console.log('Student Login attempt:', credentials);
        navigate('/dashboard/student');
    };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#FF0000' }}>
                    <i className="fas fa-university"></i>
                </div>
                <h1 style={titleStyle}>Student and Faculty Management</h1>
                
                <form onSubmit={handleSubmit} className="mb-4">
                    <input
                        type="text"
                        placeholder="Student ID"
                        style={inputStyle}
                        value={credentials.studentId}
                        onChange={(e) => setCredentials({...credentials, studentId: e.target.value})}
                        required
                    />
                    
                    <input
                        type="password"
                        placeholder="Password"
                        style={inputStyle}
                        value={credentials.password}
                        onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                        required
                    />
                    
                    <button
                        type="submit"
                        style={{
                            ...buttonStyle,
                            background: '#000000',
                            color: '#ffffff'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#333333'}
                        onMouseOut={(e) => e.target.style.background = '#000000'}
                    >
                        Login as Student
                    </button>
                </form>

                <div style={dividerStyle}>
                    <div style={lineStyle}></div>
                    <span style={{ padding: '0 10px' }}>or login as</span>
                    <div style={lineStyle}></div>
                </div>

                <Link to="/faculty/login" className="d-block" style={{ textDecoration: 'none' }}>
                    <button 
                        style={{
                            ...buttonStyle,
                            background: '#ffffff',
                            color: '#000000',
                            border: '1px solid #000000'
                        }}
                        onMouseOver={e => e.target.style.background = '#f5f5f5'}
                        onMouseOut={e => e.target.style.background = '#ffffff'}
                    >
                        Faculty
                    </button>
                </Link>
                
                <Link to="/admin/login" className="d-block" style={{ textDecoration: 'none' }}>
                    <button 
                        style={{
                            ...buttonStyle,
                            background: '#ffffff',
                            color: '#000000',
                            border: '1px solid #000000',
                            marginBottom: '0'
                        }}
                        onMouseOver={e => e.target.style.background = '#f5f5f5'}
                        onMouseOut={e => e.target.style.background = '#ffffff'}
                    >
                        Administrator
                    </button>
                </Link>

                <div className="mt-3">
                    <a href="#" style={{ 
                        color: '#666666', 
                        textDecoration: 'none',
                        fontSize: '0.9rem'
                    }}>
                        Forgot Password?
                    </a>
                </div>
            </div>
        </div>
    );
};

export default AuthSelection;