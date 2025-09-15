import React from 'react';

const Card = ({ children, className = '', style = {}, ...props }) => {
    const cardStyle = {
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        border: 'none',
        borderRadius: '10px',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        ...style
    };

    return (
        <div 
            className={`card ${className}`} 
            style={cardStyle}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }}
            {...props}
        >
            {children}
        </div>
    );
};

const CardHeader = ({ children, className = '', ...props }) => {
    return (
        <div 
            className={`card-header ${className}`} 
            style={{
                background: '#f8f9fa',
                borderBottom: '2px solid #007bff',
                fontWeight: '500',
                borderRadius: '10px 10px 0 0'
            }}
            {...props}
        >
            {children}
        </div>
    );
};

const CardBody = ({ children, className = '', ...props }) => {
    return (
        <div 
            className={`card-body ${className}`} 
            style={{ padding: '1.5rem' }}
            {...props}
        >
            {children}
        </div>
    );
};

const CardTitle = ({ children, className = '', as: Component = 'h5', ...props }) => {
    return (
        <Component 
            className={`card-title ${className}`} 
            style={{
                color: '#007bff',
                fontWeight: '500',
                marginBottom: '1rem'
            }}
            {...props}
        >
            {children}
        </Component>
    );
};

const CardText = ({ children, className = '', ...props }) => {
    return (
        <p 
            className={`card-text ${className}`} 
            style={{
                color: '#666',
                lineHeight: '1.6',
                marginBottom: '1rem'
            }}
            {...props}
        >
            {children}
        </p>
    );
};

const CardFooter = ({ children, className = '', ...props }) => {
    return (
        <div 
            className={`card-footer ${className}`} 
            style={{
                background: '#f8f9fa',
                borderTop: '1px solid #dee2e6',
                borderRadius: '0 0 10px 10px'
            }}
            {...props}
        >
            {children}
        </div>
    );
};

const CardImg = ({ src, alt, className = '', top = false, bottom = false, ...props }) => {
    let imgClasses = 'card-img';
    if (top) imgClasses += '-top';
    if (bottom) imgClasses += '-bottom';
    
    return (
        <img 
            src={src} 
            alt={alt} 
            className={`${imgClasses} ${className}`}
            style={{
                borderRadius: top ? '10px 10px 0 0' : bottom ? '0 0 10px 10px' : '10px'
            }}
            {...props} 
        />
    );
};

// Attach subcomponents to main Card component
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Title = CardTitle;
Card.Text = CardText;
Card.Footer = CardFooter;
Card.Img = CardImg;

export default Card;