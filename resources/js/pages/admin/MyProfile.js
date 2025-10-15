import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MyProfile = () => {
    const [adminData, setAdminData] = useState({
        admin_id: '',
        employee_number: '',
        username: '',
        user_id: '',
        first_name: '',
        last_name: '',
        position: '',
        phone: '',
        email: ''
    });

    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        
        const fetchAdminData = async () => {
            try {
                const response = await axios.get('/api/admin/1');
                if (isMounted) {
                    setAdminData(response.data);
                    setEditData(response.data);
                    setIsLoading(false);
                }
            } catch (error) {
                if (isMounted) {
                    console.error('Error fetching admin data:', error);
                    setError('Failed to load admin data');
                    setIsLoading(false);
                }
            }
        };

        fetchAdminData();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleEdit = () => {
        setIsEditing(true);
        setEditData({...adminData});
    };

    const handleCancel = () => {
        setIsEditing(false);
        setEditData({...adminData});
    };

    const handleSave = async () => {
        try {
            const response = await axios.put(`/api/admin/${adminData.id}`, editData);
            setAdminData(response.data);
            setIsEditing(false);
            alert('Profile updated successfully!');
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Failed to update profile. Please try again.');
        }
    };

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    const styles = {
        container: {
            padding: '2rem',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        },
        header: {
            marginBottom: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        title: {
            fontSize: '1.5rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: '#333'
        },
        subtitle: {
            color: '#666',
            marginBottom: '1rem'
        },
        editButton: {
            backgroundColor: '#000000', // Changed from #6c63ff
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease'
        },
        saveButton: {
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            marginRight: '0.5rem',
            transition: 'background-color 0.2s ease'
        },
        cancelButton: {
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease'
        },
        infoGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
        },
        infoItem: {
            marginBottom: '1.5rem'
        },
        label: {
            color: '#666',
            fontSize: '0.875rem',
            marginBottom: '0.5rem'
        },
        value: {
            color: '#333',
            fontSize: '1rem',
            fontWeight: '500'
        },
        input: {
            width: '100%',
            padding: '0.5rem',
            borderRadius: '4px',
            border: '1px solid #ccc',
            fontSize: '1rem',
            color: '#333'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h2 style={styles.title}>Administrator Profile</h2>
                    <p style={styles.subtitle}>Your administrative account information</p>
                </div>
                {!isEditing ? (
                    <button onClick={handleEdit} style={styles.editButton}>
                        Edit Profile
                    </button>
                ) : (
                    <div>
                        <button onClick={handleSave} style={styles.saveButton}>
                            Save
                        </button>
                        <button onClick={handleCancel} style={styles.cancelButton}>
                            Cancel
                        </button>
                    </div>
                )}
            </div>

            <div style={styles.infoGrid}>
                <InfoField
                    label="Admin ID"
                    value={adminData.admin_id}
                    readOnly={true}
                />
                <InfoField
                    label="Employee Number"
                    value={adminData.employee_number}
                    readOnly={true}
                />
                <InfoField
                    label="Username"
                    value={adminData.username}
                    readOnly={true}
                />
                <InfoField
                    label="User ID"
                    value={adminData.user_id}
                    readOnly={true}
                />
                <InfoField
                    label="First Name"
                    value={adminData.first_name}
                    isEditing={isEditing}
                    editValue={editData?.first_name}
                    onChange={(e) => setEditData({...editData, first_name: e.target.value})}
                />
                <InfoField
                    label="Last Name"
                    value={adminData.last_name}
                    isEditing={isEditing}
                    editValue={editData?.last_name}
                    onChange={(e) => setEditData({...editData, last_name: e.target.value})}
                />
                <InfoField
                    label="Position"
                    value={adminData.position}
                    isEditing={isEditing}
                    editValue={editData?.position}
                    onChange={(e) => setEditData({...editData, position: e.target.value})}
                />
                <InfoField
                    label="Phone"
                    value={adminData.phone}
                    isEditing={isEditing}
                    editValue={editData?.phone}
                    onChange={(e) => setEditData({...editData, phone: e.target.value})}
                />
                <InfoField
                    label="Email"
                    value={adminData.email}
                    isEditing={isEditing}
                    editValue={editData?.email}
                    onChange={(e) => setEditData({...editData, email: e.target.value})}
                />
            </div>
        </div>
    );
};

const InfoField = ({ label, value, isEditing, editValue, onChange, readOnly }) => {
    // Ensure editValue is never undefined
    const inputValue = editValue || '';

    const styles = {
        infoItem: {
            marginBottom: '1.5rem'
        },
        label: {
            color: '#666',
            fontSize: '0.875rem',
            marginBottom: '0.5rem'
        },
        value: {
            color: '#333',
            fontSize: '1rem',
            fontWeight: '500'
        },
        input: {
            width: '100%',
            padding: '0.5rem',
            borderRadius: '4px',
            border: '1px solid #ccc',
            fontSize: '1rem'
        }
    };

    return (
        <div style={styles.infoItem}>
            <p style={styles.label}>{label}</p>
            {isEditing && !readOnly ? (
                <input
                    style={styles.input}
                    value={inputValue}
                    onChange={onChange}
                    type={label === 'Email' ? 'email' : 'text'}
                />
            ) : (
                <p style={styles.value}>{value}</p>
            )}
        </div>
    );
};

export default MyProfile;