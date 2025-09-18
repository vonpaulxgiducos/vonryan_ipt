import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const styles = {
        container: {
            backgroundColor: '#FFFFFF',
            color: '#333333',
            minHeight: '100vh',
            padding: '2rem 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        },
        contentWrapper: {
            maxWidth: '1200px',
            width: '100%',
            padding: '0 1rem'
        },
        heading: {
            color: '#333333',
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '2rem',
            borderBottom: '2px solid #FF0000',
            textAlign: 'center',
            paddingBottom: '0.5rem'
        },
        formCard: {
            backgroundColor: '#f8f9fa',
            border: 'none',
            borderLeft: '3px solid #FF0000',
            padding: '2rem',
            marginBottom: '2rem'
        },
        infoCard: {
            backgroundColor: '#f8f9fa',
            border: 'none',
            borderBottom: '3px solid #FFD700',
            padding: '1.5rem',
            marginBottom: '2rem'
        },
        cardTitle: {
            color: '#FF0000',
            fontSize: '1.5rem',
            marginBottom: '1rem'
        },
        formControl: {
            border: '1px solid #dee2e6',
            borderRadius: '4px',
            padding: '0.5rem',
            width: '100%',
            marginBottom: '1rem'
        },
        button: {
            backgroundColor: '#FF0000',
            color: '#FFFFFF',
            border: 'none',
            padding: '0.8rem 1.5rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease'
        },
        label: {
            color: '#333333',
            marginBottom: '0.5rem',
            display: 'block',
            fontWeight: '500'
        },
        infoItem: {
            marginBottom: '1.5rem'
        },
        infoTitle: {
            color: '#FF0000',
            fontSize: '1.1rem',
            marginBottom: '0.5rem'
        },
        infoText: {
            color: '#333333',
            lineHeight: '1.6'
        },
        alert: {
            padding: '1rem',
            marginBottom: '1rem',
            borderRadius: '4px',
            color: '#155724',
            backgroundColor: '#d4edda',
            border: '1px solid #c3e6cb'
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/contacts', formData);
            setStatus('Message sent successfully!');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            setStatus('Failed to send message. Please try again.');
            console.error('Error:', error);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.contentWrapper}>
                <h1 style={styles.heading}>Contact</h1>

                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div style={styles.formCard}>
                            <h2 style={styles.cardTitle}>Send a Message</h2>
                            {status && <div style={styles.alert}>{status}</div>}
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-6">
                                        <label style={styles.label}>Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            style={styles.formControl}
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label style={styles.label}>Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            style={styles.formControl}
                                            required
                                        />
                                    </div>
                                </div>
                                <label style={styles.label}>Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    style={{...styles.formControl, height: '150px'}}
                                    required
                                ></textarea>
                                <button 
                                    type="submit" 
                                    style={styles.button}
                                    onMouseOver={(e) => e.target.style.backgroundColor = '#cc0000'}
                                    onMouseOut={(e) => e.target.style.backgroundColor = '#FF0000'}
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div style={styles.infoCard}>
                            <h3 style={styles.cardTitle}>Contact Information</h3>
                            <div style={styles.infoItem}>
                                <h4 style={styles.infoTitle}>Email</h4>
                                <p style={styles.infoText}>vonpaul.giducos@gmail.com</p>
                            </div>
                            <div style={styles.infoItem}>
                                <h4 style={styles.infoTitle}>Contact Number</h4>
                                <p style={styles.infoText}>+639760429330</p>
                            </div>
                            <div style={styles.infoItem}>
                                <h4 style={styles.infoTitle}>Address</h4>
                                <p style={styles.infoText}>
                                    Brgy. Maon, Butuan City<br />
                                    Agusan del Norte, Philippines
                                </p>
                            </div>
                        </div>

                        <div style={styles.infoCard}>
                            <h3 style={styles.cardTitle}>Business Hours</h3>
                            <div style={styles.infoText}>
                                <p><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                                <p><strong>Saturday:</strong> 10:00 AM - 4:00 PM</p>
                                <p><strong>Sunday:</strong> Closed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;