import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ContactManager = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingContact, setEditingContact] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const styles = {
        container: {
            padding: '2rem',
            maxWidth: '1200px',
            margin: '0 auto',
            minHeight: 'calc(100vh - 200px)'
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginTop: '2rem'
        },
        card: {
            background: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            borderLeft: '3px solid #FF0000'
        },
        heading: {
            margin: '0 0 0.5rem',
            color: '#333'
        },
        email: {
            color: '#666',
            marginBottom: '0.5rem'
        },
        message: {
            color: '#444',
            marginBottom: '1rem'
        },
        deleteBtn: {
            background: '#FF0000',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer'
        },
        modal: {
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
            zIndex: 1000,
            width: '90%',
            maxWidth: '500px'
        },
        overlay: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            zIndex: 999
        },
        input: {
            width: '100%',
            padding: '0.5rem',
            marginBottom: '1rem',
            border: '1px solid #ddd',
            borderRadius: '4px'
        },
        buttonGroup: {
            display: 'flex',
            gap: '1rem',
            marginTop: '1rem'
        },
        editBtn: {
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '0.5rem'
        },
        saveBtn: {
            background: '#4CAF50',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer'
        },
        cancelBtn: {
            background: '#666',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer'
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const response = await axios.get('/api/contacts');
            setContacts(response.data.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch contacts');
            setLoading(false);
        }
    };

    const handleEdit = (contact) => {
        setEditingContact(contact);
        setFormData({
            name: contact.name,
            email: contact.email,
            message: contact.message
        });
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async () => {
        try {
            const response = await axios.put(`/api/contacts/${editingContact.id}`, formData);
            setContacts(contacts.map(contact => 
                contact.id === editingContact.id ? response.data.data : contact
            ));
            setEditingContact(null);
        } catch (err) {
            setError('Failed to update contact');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this contact?')) {
            try {
                await axios.delete(`/api/contacts/${id}`);
                setContacts(contacts.filter(contact => contact.id !== id));
            } catch (err) {
                setError('Failed to delete contact');
            }
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>;
    if (error) return <div style={{ textAlign: 'center', padding: '2rem', color: '#FF0000' }}>{error}</div>;

    return (
        <div style={styles.container}>
            <h2>Contact Manager</h2>
            <div style={styles.grid}>
                {contacts.map(contact => (
                    <div key={contact.id} style={styles.card}>
                        <h3 style={styles.heading}>{contact.name}</h3>
                        <p style={styles.email}>{contact.email}</p>
                        <p style={styles.message}>{contact.message}</p>
                        <div style={styles.buttonGroup}>
                            <button 
                                style={styles.editBtn}
                                onClick={() => handleEdit(contact)}
                            >
                                Edit
                            </button>
                            <button 
                                style={styles.deleteBtn}
                                onClick={() => handleDelete(contact.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {editingContact && (
                <>
                    <div style={styles.overlay} onClick={() => setEditingContact(null)} />
                    <div style={styles.modal}>
                        <h3>Edit Contact</h3>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            style={styles.input}
                            placeholder="Name"
                        />
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            style={styles.input}
                            placeholder="Email"
                        />
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            style={{...styles.input, height: '100px'}}
                            placeholder="Message"
                        />
                        <div style={styles.buttonGroup}>
                            <button style={styles.saveBtn} onClick={handleUpdate}>
                                Save Changes
                            </button>
                            <button style={styles.cancelBtn} onClick={() => setEditingContact(null)}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ContactManager;