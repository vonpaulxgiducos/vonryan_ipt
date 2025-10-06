import React from 'react';

const AdminDashboard = () => {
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
            fontSize: '2rem',
            fontWeight: '600'
        },
        statsContainer: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem'
        },
        statCard: {
            background: '#ffffff',
            padding: '1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            border: '1px solid #e0e0e0'
        },
        statTitle: {
            color: '#666666',
            fontSize: '1rem',
            marginBottom: '0.5rem'
        },
        statValue: {
            color: '#000000',
            fontSize: '1.8rem',
            fontWeight: '600'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Admin Dashboard</h1>
                <p>Manage system settings and monitor overall performance</p>
            </div>

            <div style={styles.statsContainer}>
                <div style={styles.statCard}>
                    <h3 style={styles.statTitle}>Total Students</h3>
                    <p style={styles.statValue}>1,234</p>
                </div>
                <div style={styles.statCard}>
                    <h3 style={styles.statTitle}>Total Faculty</h3>
                    <p style={styles.statValue}>89</p>
                </div>
                <div style={styles.statCard}>
                    <h3 style={styles.statTitle}>Active Courses</h3>
                    <p style={styles.statValue}>156</p>
                </div>
                <div style={styles.statCard}>
                    <h3 style={styles.statTitle}>System Status</h3>
                    <p style={styles.statValue}>Online</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;