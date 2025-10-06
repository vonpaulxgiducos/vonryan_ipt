import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const Home = () => {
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
        jumbotron: {
            backgroundColor: '#f8f9fa',
            border: 'none',
            borderLeft: '3px solid #FF0000',
            padding: '4rem',
            marginBottom: '2rem'
        },
        card: {
            backgroundColor: '#f8f9fa',
            border: 'none',
            borderBottom: '3px solid #FFD700',
            padding: '2rem',
            marginBottom: '2rem',
            transition: 'transform 0.3s ease'
        },
        title: {
            color: '#333333',
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '1.5rem',
            borderBottom: '2px solid #FF0000',
            paddingBottom: '0.5rem'
        },
        subtitle: {
            color: '#666666',
            fontSize: '1.2rem',
            marginBottom: '2rem',
            lineHeight: '1.6'
        },
        button: {
            backgroundColor: '#FF0000',
            color: '#FFFFFF',
            border: 'none',
            padding: '0.8rem 1.5rem',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease'
        },
        cardTitle: {
            color: '#FF0000',
            fontSize: '1.5rem',
            marginBottom: '1rem'
        },
        cardText: {
            color: '#333333',
            lineHeight: '1.6'
        }
    };

    const dashboardItems = [
        {
            title: 'My Courses',
            description: 'View your enrolled courses and academic progress.',
        },
        {
            title: 'Grades',
            description: 'Check your current grades and academic performance.',
        },
        {
            title: 'Schedule',
            description: 'Access your class schedule and important dates.',
        }
    ];

    return (
        <div style={styles.container}>
            <div style={styles.contentWrapper}>
                <div className="row justify-content-center">
                    <div className="col-12">
                        <div style={styles.jumbotron}>
                            <h1 style={styles.title}>Student Dashboard</h1>
                            <p style={styles.subtitle}>
                                Welcome back, Student! Here's your academic overview.
                            </p>
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="text-center">
                                        <h3 style={{ color: '#FF0000' }}>Current GPA</h3>
                                        <h2>3.75</h2>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="text-center">
                                        <h3 style={{ color: '#FF0000' }}>Units Enrolled</h3>
                                        <h2>18</h2>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="text-center">
                                        <h3 style={{ color: '#FF0000' }}>Attendance</h3>
                                        <h2>95%</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {dashboardItems.map((item, index) => (
                        <div key={index} className="col-md-4">
                            <div 
                                style={styles.card}
                                onMouseOver={(e) => e.target.style.transform = 'translateY(-5px)'}
                                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                            >
                                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                                    {item.icon}
                                </div>
                                <h3 style={styles.cardTitle}>{item.title}</h3>
                                <p style={styles.cardText}>
                                    {item.description}
                                </p>
                                <Button 
                                    style={styles.button}
                                    onMouseOver={(e) => e.target.style.backgroundColor = '#cc0000'}
                                    onMouseOut={(e) => e.target.style.backgroundColor = '#FF0000'}
                                >
                                    View Details
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="row mt-4">
                    <div className="col-12">
                        <div style={styles.card}>
                            <h3 style={styles.cardTitle}>Upcoming Deadlines</h3>
                            <div className="table-responsive">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Course</th>
                                            <th>Assignment</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Oct 5, 2025</td>
                                            <td>Mathematics</td>
                                            <td>Calculus Project</td>
                                            <td><span className="text-warning">Pending</span></td>
                                        </tr>
                                        <tr>
                                            <td>Oct 7, 2025</td>
                                            <td>Physics</td>
                                            <td>Lab Report</td>
                                            <td><span className="text-danger">Due Soon</span></td>
                                        </tr>
                                        <tr>
                                            <td>Oct 10, 2025</td>
                                            <td>Programming</td>
                                            <td>Final Project</td>
                                            <td><span className="text-primary">In Progress</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;