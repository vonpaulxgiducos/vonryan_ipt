import React from 'react';

const StudentDashboard = () => {
    const styles = {
        container: {
            padding: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
        },
        header: {
            borderBottom: '2px solid #FF0000',
            marginBottom: '2rem',
            paddingBottom: '1rem'
        },
        title: {
            color: '#000000',
            fontSize: '2.5rem',
            fontWeight: '600',
            marginBottom: '1rem'
        },
        welcomeText: {
            color: '#666666',
            fontSize: '1.2rem',
            lineHeight: '1.6'
        },
        highlight: {
            color: '#FF0000',
            fontWeight: '600'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Welcome to Student Portal</h1>
                <p style={styles.welcomeText}>
                    Welcome to your student dashboard. Here you can access your academic
                    information, manage your courses, and stay updated with your
                    academic journey at <span style={styles.highlight}>Fr. Saturnino Urios University</span>.
                </p>
            </div>
        </div>
    );
};

export default StudentDashboard;