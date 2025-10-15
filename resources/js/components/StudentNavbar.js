import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const StudentNavbar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path) => {
        return location.pathname === path;
    };

    const navbarStyle = {
        background: '#000000',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        borderBottom: '2px solid #FF0000'
    };

    const brandStyle = {
        fontWeight: '700',
        fontSize: '1.3rem',
        color: '#FFFFFF',
        textDecoration: 'none',
        letterSpacing: '1px'
    };

    const linkStyle = (active) => ({
        color: active ? '#FF0000' : '#FFFFFF',
        textDecoration: 'none',
        fontWeight: active ? '600' : '400',
        padding: '8px 16px',
        transition: 'all 0.3s ease',
        background: 'transparent',
        letterSpacing: '0.5px',
        border: active ? '1px solid #FF0000' : '1px solid transparent'
    });

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userRole');
        navigate('/');
    };

    return (
        <nav className="navbar navbar-expand-lg" style={navbarStyle}>
            <div className="container">
                <Link className="navbar-brand" to="/dashboard/student" style={brandStyle}>
                    Student Portal
                </Link>
                
                <ul className="navbar-nav" style={{ marginLeft: '50px' }}>
                    <li className="nav-item">
                        <Link 
                            to="/dashboard/student/personal-info" 
                            style={linkStyle(isActive('/dashboard/student/personal-info'))}
                        >
                            Personal Info
                        </Link>
                    </li>
                    <li className="nav-item" style={{ marginLeft: '20px' }}>
                        <Link 
                            to="/dashboard/student/academic-details" 
                            style={linkStyle(isActive('/dashboard/student/academic-details'))}
                        >
                            Academic Details
                        </Link>
                    </li>
                    <li className="nav-item" style={{ marginLeft: '20px' }}>
                        <Link 
                            to="/dashboard/student/enrollment" 
                            style={linkStyle(isActive('/dashboard/student/enrollment'))}
                        >
                            Enrollment
                        </Link>
                    </li>
                </ul>
                
                <button 
                    onClick={handleLogout}
                    style={{
                        background: 'transparent',
                        border: '1px solid #FF0000',
                        color: '#FFFFFF',
                        padding: '8px 16px',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        marginLeft: 'auto'
                    }}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default StudentNavbar;