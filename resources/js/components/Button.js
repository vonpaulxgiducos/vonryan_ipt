import React from 'react';

const Button = ({ 
    children, 
    onClick, 
    type = 'button', 
    variant = 'primary', 
    size = 'md',
    disabled = false,
    className = '',
    ...props 
}) => {
    // Base button classes
    const baseClasses = 'btn';
    
    // Variant classes for different button types
    const variantClasses = {
        primary: 'btn-primary',
        secondary: 'btn-secondary',
        success: 'btn-success',
        danger: 'btn-danger',
        warning: 'btn-warning',
        info: 'btn-info',
        light: 'btn-light',
        dark: 'btn-dark',
        link: 'btn-link',
        outline: 'btn-outline-primary'
    };
    
    // Size classes
    const sizeClasses = {
        sm: 'btn-sm',
        md: '',
        lg: 'btn-lg'
    };

    // Combine all classes
    const buttonClasses = [
        baseClasses,
        variantClasses[variant] || variantClasses.primary,
        sizeClasses[size] || '',
        className
    ].filter(Boolean).join(' ');

    return (
        <button 
            type={type}
            className={buttonClasses}
            onClick={onClick}
            disabled={disabled}
            style={{
                transition: 'all 0.3s ease',
                border: 'none',
                borderRadius: '5px',
                fontWeight: '500'
            }}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;