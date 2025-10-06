import React from 'react';

const FacultyDashboard = () => {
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
        courseGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem'
        },
        courseCard: {
            background: '#ffffff',
            padding: '1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            border: '1px solid #e0e0e0'
        },
        courseTitle: {
            color: '#000000',
            fontSize: '1.2rem',
            marginBottom: '1rem'
        },
        courseInfo: {
            color: '#666666',
            fontSize: '0.9rem',
            marginBottom: '0.5rem'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Faculty Dashboard</h1>
                <p>Manage your courses and view student performance</p>
            </div>

            <div style={styles.courseGrid}>
                <div style={styles.courseCard}>
                    <h3 style={styles.courseTitle}>Computer Science 101</h3>
                    <p style={styles.courseInfo}>Students Enrolled: 35</p>
                    <p style={styles.courseInfo}>Schedule: MWF 9:00 AM</p>
                    <p style={styles.courseInfo}>Room: CS-Lab 1</p>
                </div>
                <div style={styles.courseCard}>
                    <h3 style={styles.courseTitle}>Programming Fundamentals</h3>
                    <p style={styles.courseInfo}>Students Enrolled: 42</p>
                    <p style={styles.courseInfo}>Schedule: TTH 10:30 AM</p>
                    <p style={styles.courseInfo}>Room: Lab 2A</p>
                </div>
                <div style={styles.courseCard}>
                    <h3 style={styles.courseTitle}>Data Structures</h3>
                    <p style={styles.courseInfo}>Students Enrolled: 28</p>
                    <p style={styles.courseInfo}>Schedule: MWF 2:00 PM</p>
                    <p style={styles.courseInfo}>Room: CS-201</p>
                </div>
            </div>
        </div>
    );
};

export default FacultyDashboard;