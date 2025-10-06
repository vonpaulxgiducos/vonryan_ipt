import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerStyle = {
        background: '#000000',
        color: '#FFFFFF',
        marginTop: 'auto',
        borderTop: '2px solid #FF0000'
    };

    const linkStyle = {
        color: '#FFFFFF',
        textDecoration: 'none',
        transition: 'color 0.2s ease'
    };

    const brandStyle = {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: '1.2rem',
        letterSpacing: '1px'
    };

    return (
        <footer style={footerStyle} className="mt-5">
            <div className="container py-4">
                <div className="row align-items-center">
                    <div className="col-md-6 mb-3 mb-md-0">
                        <h5 style={brandStyle} className="mb-2">Father Saturnino Urios University</h5>
                        <p className="mb-1" style={{ color: '#FFFFFF' }}>
                            Luceat Lux Vestra | Contact us on fb: FSUU, Butuan City Philippines
                        </p>
                    </div>
                    
                    <div className="col-md-6 text-md-end">
                        <div className="mb-2">
                            <a 
                                href="#" 
                                style={{...linkStyle, marginRight: '15px'}}
                                onMouseEnter={(e) => e.target.style.color = '#FF0000'}
                                onMouseLeave={(e) => e.target.style.color = '#FFFFFF'}
                            >
                                Design
                            </a>
                            {" "}
                            <a 
                                href="#" 
                                style={{...linkStyle, marginRight: '15px'}}
                                onMouseEnter={(e) => e.target.style.color = '#FF0000'}
                                onMouseLeave={(e) => e.target.style.color = '#FFFFFF'}
                            >
                                Development
                            </a>
                            {" "}
                            <a 
                                href="#" 
                                style={linkStyle}
                                onMouseEnter={(e) => e.target.style.color = '#FF0000'}
                                onMouseLeave={(e) => e.target.style.color = '#FFFFFF'}
                            >
                                Deploy
                            </a>
                        </div>
                        <p className="mb-0" style={{ color: '#FFFFFF', fontSize: '0.9rem' }}>
                            &copy; {currentYear} FSUU. All rights reserved.
                        </p>
                    </div>
                </div>
                
                <hr style={{ borderColor: '#FF0000', margin: '1.5rem 0 1rem 0', opacity: '0.3' }} />
                <div className="row">
                    <div className="col-12 text-center">
                        <small style={{ color: '#FFFFFF' }}>
                            Student Dashboard
                        </small>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;