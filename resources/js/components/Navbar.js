import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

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

    return (
        <nav className="navbar navbar-expand-lg" style={navbarStyle}>
            <div className="container">
                <Link 
                    className="navbar-brand" 
                    to="/" 
                    style={{
                        ...brandStyle,
                        textDecoration: 'none'  // This ensures no underscore appears
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.color = '#FF0000';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.color = '#FFFFFF';
                    }}
                >
                    VonDev
                </Link>
                
                <button 
                    className="navbar-toggler" 
                    type="button"
                    onClick={toggleNavbar}
                    aria-controls="navbarNav" 
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                    style={{
                        border: '1px solid #FF0000',
                        borderRadius: '0'
                    }}
                >
                    <span 
                        className="navbar-toggler-icon"
                        style={{
                            backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%28255, 255, 255, 1%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e\")"
                        }}
                    ></span>
                </button>
                
                <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
                    <ul className="navbar-nav" style={{ marginLeft: '50px', display: 'flex', flexDirection: 'row' }}>
                        {['Home', 'About', 'Contact'].map((item, index) => (
                            <li className="nav-item" key={index} style={{ marginRight: '30px' }}>
                                <Link 
                                    className="nav-link" 
                                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                                    onClick={closeNavbar}
                                    style={linkStyle(isActive(item === 'Home' ? '/' : `/${item.toLowerCase()}`))}
                                    onMouseEnter={(e) => {
                                        if (!isActive(item === 'Home' ? '/' : `/${item.toLowerCase()}`)) {
                                            e.target.style.color = '#FF0000';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (!isActive(item === 'Home' ? '/' : `/${item.toLowerCase()}`)) {
                                            e.target.style.color = '#FFFFFF';
                                        }
                                    }}
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;