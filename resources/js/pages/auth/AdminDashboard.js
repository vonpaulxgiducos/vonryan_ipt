import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        students: 0,
        faculty: 0,
        departments: 0,
        courses: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await axios.get('/api/dashboard/stats');
            setStats(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            setError('Failed to load dashboard data');
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={styles.loadingContainer}>
                <div style={styles.loadingText}>Loading dashboard data...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={styles.errorContainer}>
                <div style={styles.errorText}>{error}</div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.welcome}>Welcome, Administrator</h2>
                <p style={styles.subtitle}>Monitor and manage university data</p>
            </div>

            <div style={styles.statsGrid}>
                <Link to="/dashboard/students" style={styles.statCard}>
                    <div style={styles.statValue}>{stats.students}</div>
                    <div style={styles.statLabel}>Students</div>
                </Link>

                <Link to="/dashboard/faculty" style={styles.statCard}>
                    <div style={styles.statValue}>{stats.faculty}</div>
                    <div style={styles.statLabel}>Faculty</div>
                </Link>

                <Link to="/dashboard/departments" style={styles.statCard}>
                    <div style={styles.statValue}>{stats.departments}</div>
                    <div style={styles.statLabel}>Departments</div>
                </Link>

                <Link to="/dashboard/courses" style={styles.statCard}>
                    <div style={styles.statValue}>{stats.courses}</div>
                    <div style={styles.statLabel}>Courses</div>
                </Link>
            </div>
        </div>
    );
};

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
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        textDecoration: 'none',
        border: '1px solid #e0e0e0',
        '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        }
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
    loadingContainer: {
        padding: '2rem',
        textAlign: 'center'
    },
    loadingText: {
        fontSize: '1.2rem',
        color: '#666'
    },
    errorContainer: {
        padding: '2rem',
        textAlign: 'center'
    },
    errorText: {
        fontSize: '1.2rem',
        color: '#dc3545'
    }
};

export default AdminDashboard;