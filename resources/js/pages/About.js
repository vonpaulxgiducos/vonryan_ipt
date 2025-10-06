import React from 'react';

const About = () => {
    const styles = {
        container: {
            backgroundColor: '#FFFFFF',
            color: '#333333',
            minHeight: '100vh',
            padding: '2rem'
        },
        personalInfoContainer: {
            padding: '2rem',
            maxWidth: '900px',
            margin: '0 auto'
        },
        personalInfoHeader: {
            borderBottom: '2px solid #FF0000',
            marginBottom: '2rem',
            paddingBottom: '1rem'
        },
        personalInfoTitle: {
            color: '#000000',
            fontSize: '2rem',
            fontWeight: '600',
            marginBottom: '1rem'
        },
        personalInfoSection: {
            background: '#ffffff',
            padding: '1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            border: '1px solid #e0e0e0',
            marginBottom: '1.5rem'
        },
        personalInfoSectionTitle: {
            color: '#000000',
            fontSize: '1.2rem',
            fontWeight: '600',
            marginBottom: '1rem',
            borderBottom: '1px solid #e0e0e0',
            paddingBottom: '0.5rem'
        },
        infoGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            marginBottom: '1rem'
        },
        label: {
            color: '#666666',
            fontSize: '0.9rem'
        },
        value: {
            color: '#000000',
            fontSize: '1rem',
            fontWeight: '500'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.personalInfoContainer}>
                <div style={styles.personalInfoHeader}>
                    <h1 style={styles.personalInfoTitle}>Personal Information</h1>
                </div>

                <div style={styles.personalInfoSection}>
                    <h2 style={styles.personalInfoSectionTitle}>Student Details</h2>
                    <div style={styles.infoGrid}>
                        <div>
                            <p style={styles.label}>Student ID</p>
                            <p style={styles.value}>2023-0001</p>
                        </div>
                        <div>
                            <p style={styles.label}>Program</p>
                            <p style={styles.value}>Bachelor of Science in Information Technology</p>
                        </div>
                        <div>
                            <p style={styles.label}>Year Level</p>
                            <p style={styles.value}>3rd Year</p>
                        </div>
                        <div>
                            <p style={styles.label}>Section</p>
                            <p style={styles.value}>A</p>
                        </div>
                    </div>
                </div>

                <div style={styles.personalInfoSection}>
                    <h2 style={styles.personalInfoSectionTitle}>Personal Details</h2>
                    <div style={styles.infoGrid}>
                        <div>
                            <p style={styles.label}>Full Name</p>
                            <p style={styles.value}>Juan Dela Cruz</p>
                        </div>
                        <div>
                            <p style={styles.label}>Date of Birth</p>
                            <p style={styles.value}>January 1, 2000</p>
                        </div>
                        <div>
                            <p style={styles.label}>Gender</p>
                            <p style={styles.value}>Male</p>
                        </div>
                        <div>
                            <p style={styles.label}>Civil Status</p>
                            <p style={styles.value}>Single</p>
                        </div>
                    </div>
                </div>

                <div style={styles.personalInfoSection}>
                    <h2 style={styles.personalInfoSectionTitle}>Contact Information</h2>
                    <div style={styles.infoGrid}>
                        <div>
                            <p style={styles.label}>Email</p>
                            <p style={styles.value}>juan.delacruz@urios.edu.ph</p>
                        </div>
                        <div>
                            <p style={styles.label}>Mobile Number</p>
                            <p style={styles.value}>+63 912 345 6789</p>
                        </div>
                        <div>
                            <p style={styles.label}>Address</p>
                            <p style={styles.value}>123 Main Street, Butuan City</p>
                        </div>
                        <div>
                            <p style={styles.label}>Emergency Contact</p>
                            <p style={styles.value}>Maria Dela Cruz (Mother) - +63 923 456 7890</p>
                        </div>
                    </div>
                </div>

                <div style={styles.personalInfoSection}>
                    <h2 style={styles.personalInfoSectionTitle}>Academic Status</h2>
                    <div style={styles.infoGrid}>
                        <div>
                            <p style={styles.label}>Current GPA</p>
                            <p style={styles.value}>3.75</p>
                        </div>
                        <div>
                            <p style={styles.label}>Units Completed</p>
                            <p style={styles.value}>85</p>
                        </div>
                        <div>
                            <p style={styles.label}>Academic Standing</p>
                            <p style={styles.value}>Good Standing</p>
                        </div>
                        <div>
                            <p style={styles.label}>Scholarship Status</p>
                            <p style={styles.value}>Dean's Lister</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;