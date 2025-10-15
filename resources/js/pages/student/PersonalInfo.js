import React from 'react';

const PersonalInfo = () => {
    const styles = {
        container: {
            padding: '2rem',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        },
        header: {
            marginBottom: '2rem'
        },
        title: {
            fontSize: '1.5rem',
            fontWeight: '600',
            marginBottom: '0.5rem',
            color: '#333'
        },
        infoSection: {
            marginBottom: '2rem'
        },
        label: {
            color: '#666',
            fontSize: '0.9rem',
            marginBottom: '0.5rem'
        },
        value: {
            color: '#333',
            fontSize: '1rem',
            fontWeight: '500'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Personal Information</h2>
            </div>
            
            <div style={styles.infoSection}>
                <div className="row mb-4">
                    <div className="col-md-6">
                        <p style={styles.label}>Student ID</p>
                        <p style={styles.value}>25100000001</p>
                    </div>
                    <div className="col-md-6">
                        <p style={styles.label}>Name</p>
                        <p style={styles.value}>Von Giducos</p>
                    </div>
                </div>
                
                <div className="row mb-4">
                    <div className="col-md-6">
                        <p style={styles.label}>Email</p>
                        <p style={styles.value}>von.giducos@university.edu</p>
                    </div>
                    <div className="col-md-6">
                        <p style={styles.label}>Phone</p>
                        <p style={styles.value}>+63 912 345 6789</p>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-12">
                        <p style={styles.label}>Address</p>
                        <p style={styles.value}>123 Main Street, Butuan City</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalInfo;