import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const styles = {
        container: {
            padding: '2rem',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        },
        header: {
            marginBottom: '2rem',
            borderBottom: '2px solid #FF0000',
            paddingBottom: '1rem'
        },
        welcome: {
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#333',
            marginBottom: '0.5rem'
        },
        subtitle: {
            color: '#666',
            marginBottom: '1rem'
        },
        statsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem'
        },
        statCard: {
            padding: '1.5rem',
            borderRadius: '8px',
            backgroundColor: '#ffffff',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            transition: 'transform 0.2s ease',
            cursor: 'pointer',
            textDecoration: 'none'
        },
        statIcon: {
            fontSize: '2rem',
            marginBottom: '1rem',
            color: '#FF0000'  // Changed from #6c63ff to #FF0000
        },
        statValue: {
            fontSize: '2rem',
            fontWeight: '600',
            color: '#333',
            marginBottom: '0.5rem'
        },
        statLabel: {
            color: '#666',
            fontSize: '0.9rem'
        },
        recentActivity: {
            marginTop: '2rem'
        },
        sectionTitle: {
            fontSize: '1.2rem',
            fontWeight: '600',
            color: '#333',
            marginBottom: '1rem',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid #eee'
        },
        activityItem: {
            padding: '1rem',
            borderLeft: '3px solid #FF0000', // Changed from #6c63ff to #FF0000
            backgroundColor: '#f8f9fa',
            marginBottom: '0.5rem'
        },
        statusBadge: {
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.875rem',
            fontWeight: '500'
        },
        addButton: {
            backgroundColor: '#FF0000', // Changed from #6c63ff to #FF0000
            color: '#fff',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500'
        }
    };

    const recentActivities = [
        {
            id: 1,
            type: 'New Student',
            description: 'Von Giducos enrolled in BSCS',
            timestamp: '2 hours ago',
            status: 'Active'
        },
        {
            id: 2,
            type: 'Faculty Update',
            description: 'Ryan Rosales updated course schedule',
            timestamp: '5 hours ago',
            status: 'Pending'
        },
        {
            id: 3,
            type: 'Department',
            description: 'New course added to CS Department',
            timestamp: '1 day ago',
            status: 'Completed'
        }
    ];

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.welcome}>Administration Dashboard</h2>
                <p style={styles.subtitle}>Welcome, System Administrator</p>
                <div className="d-flex align-items-center">
                    <span className="badge bg-primary me-2">Administrator</span>
                    <span className="badge bg-success">Active</span>
                </div>
            </div>

            <div style={styles.statsGrid}>
                <Link to="/dashboard/students" style={{ textDecoration: 'none' }}>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>3</div>
                        <div style={styles.statLabel}>Students</div>
                    </div>
                </Link>
                <Link to="/dashboard/faculty" style={{ textDecoration: 'none' }}>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>3</div>
                        <div style={styles.statLabel}>Faculty</div>
                    </div>
                </Link>
                <Link to="/dashboard/departments" style={{ textDecoration: 'none' }}>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>4</div>
                        <div style={styles.statLabel}>Departments</div>
                    </div>
                </Link>
                <Link to="/dashboard/courses" style={{ textDecoration: 'none' }}>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>5</div>
                        <div style={styles.statLabel}>Courses</div>
                    </div>
                </Link>
            </div>

            <div style={styles.recentActivity}>
                <h3 style={styles.sectionTitle}>Recent Activities</h3>
                {recentActivities.map((activity) => (
                    <div key={activity.id} style={styles.activityItem}>
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <strong>{activity.type}</strong>
                                <p className="mb-0">{activity.description}</p>
                                <small className="text-muted">{activity.timestamp}</small>
                            </div>
                            <span 
                                style={{
                                    ...styles.statusBadge,
                                    backgroundColor: 
                                        activity.status === 'Active' ? '#e6f4ea' :
                                        activity.status === 'Pending' ? '#fff3e0' : '#e3f2fd',
                                    color:
                                        activity.status === 'Active' ? '#1e7e34' :
                                        activity.status === 'Pending' ? '#ff9800' : '#1976d2'
                                }}
                            >
                                {activity.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;