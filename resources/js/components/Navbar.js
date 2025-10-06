import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const toggleNavbar = () => {
        setIsOpen(!isOpen);
    };

    const closeNavbar = () => {
        setIsOpen(false);
    };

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

    const logoutButtonStyle = {
        background: 'transparent',
        border: '1px solid #FF0000',
        color: '#FFFFFF',
        padding: '8px 16px',
        borderRadius: '5px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        marginLeft: '20px'
    };

    const handleLogout = () => {
        // Clear any stored authentication
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userRole');
        // Navigate to login page
        navigate('/');
    };

    const navItems = ['Dashboard', 'Personal Info', 'Contact', 'Contact Manager'];

    return (
        <nav className="navbar navbar-expand-lg" style={navbarStyle}>
            <div className="container">
                <Link className="navbar-brand" to="/dashboard" style={brandStyle}>
                    Student
                </Link>
                
                <button className="navbar-toggler" type="button" onClick={toggleNavbar}>
                    <span className="navbar-toggler-icon"></span>
                </button>
                
                <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
                    <ul className="navbar-nav" style={{ marginLeft: '50px', display: 'flex', flexDirection: 'row' }}>
                        {navItems.map((item, index) => (
                            <li className="nav-item" key={index} style={{ marginRight: '30px' }}>
                                <Link 
                                    className="nav-link" 
                                    to={`/dashboard${item === 'Dashboard' ? '' : `/${item.toLowerCase().replace(' ', '-')}`}`}
                                    onClick={closeNavbar}
                                    style={linkStyle(isActive(`/dashboard${item === 'Dashboard' ? '' : `/${item.toLowerCase().replace(' ', '-')}`}`))}
                                    onMouseEnter={(e) => {
                                        if (!isActive(`/dashboard${item === 'Dashboard' ? '' : `/${item.toLowerCase().replace(' ', '-')}`}`)) {
                                            e.target.style.color = '#FF0000';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive(`/dashboard${item === 'Dashboard' ? '' : `/${item.toLowerCase().replace(' ', '-')}`}`)) {
                                            e.target.style.color = '#FFFFFF';
                                        }
                                    }}
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <button
                        onClick={handleLogout}
                        style={logoutButtonStyle}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#FF0000';
                            e.target.style.color = '#FFFFFF';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = '#FFFFFF';
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;