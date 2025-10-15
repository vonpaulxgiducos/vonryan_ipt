import React from 'react';

const Enrollment = () => {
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
        section: {
            marginBottom: '2rem',
            padding: '1.5rem',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
        },
        sectionTitle: {
            fontSize: '1.2rem',
            fontWeight: '500',
            marginBottom: '1rem',
            color: '#333',
            borderBottom: '1px solid #dee2e6',
            paddingBottom: '0.5rem'
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '1rem'
        },
        th: {
            backgroundColor: '#f1f1f1',
            padding: '0.75rem',
            textAlign: 'left',
            borderBottom: '2px solid #dee2e6'
        },
        td: {
            padding: '0.75rem',
            borderBottom: '1px solid #dee2e6'
        },
        status: {
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.875rem',
            fontWeight: '500',
            backgroundColor: '#e6f4ea',
            color: '#1e7e34',
            display: 'inline-block'
        }
    };

    const enrolledCourses = [
        {
            code: 'CS301',
            name: 'Data Structures and Algorithms',
            units: 3,
            schedule: 'MWF 9:00-10:30 AM',
            room: 'CS-Lab 1',
            instructor: 'Dr. Smith'
        },
        {
            code: 'CS302',
            name: 'Database Management',
            units: 3,
            schedule: 'TTH 1:00-2:30 PM',
            room: 'CS-201',
            instructor: 'Prof. Johnson'
        },
        {
            code: 'CS303',
            name: 'Web Development',
            units: 3,
            schedule: 'MWF 2:00-3:30 PM',
            room: 'CS-Lab 2',
            instructor: 'Prof. Davis'
        }
    ];

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Enrollment Information</h2>
            </div>

            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Current Enrollment Status</h3>
                <div className="row">
                    <div className="col-md-3 mb-3">
                        <p style={{ color: '#666', marginBottom: '0.25rem' }}>Academic Year</p>
                        <p style={{ fontSize: '1rem', fontWeight: '500' }}>2025-2026</p>
                    </div>
                    <div className="col-md-3 mb-3">
                        <p style={{ color: '#666', marginBottom: '0.25rem' }}>Semester</p>
                        <p style={{ fontSize: '1rem', fontWeight: '500' }}>First Semester</p>
                    </div>
                    <div className="col-md-3 mb-3">
                        <p style={{ color: '#666', marginBottom: '0.25rem' }}>Status</p>
                        <span style={styles.status}>Enrolled</span>
                    </div>
                    <div className="col-md-3 mb-3">
                        <p style={{ color: '#666', marginBottom: '0.25rem' }}>Total Units</p>
                        <p style={{ fontSize: '1rem', fontWeight: '500' }}>9 Units</p>
                    </div>
                </div>
            </div>

            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Enrolled Courses</h3>
                <div className="table-responsive">
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Course Code</th>
                                <th style={styles.th}>Course Name</th>
                                <th style={styles.th}>Units</th>
                                <th style={styles.th}>Schedule</th>
                                <th style={styles.th}>Room</th>
                                <th style={styles.th}>Instructor</th>
                            </tr>
                        </thead>
                        <tbody>
                            {enrolledCourses.map((course, index) => (
                                <tr key={index}>
                                    <td style={styles.td}>{course.code}</td>
                                    <td style={styles.td}>{course.name}</td>
                                    <td style={styles.td}>{course.units}</td>
                                    <td style={styles.td}>{course.schedule}</td>
                                    <td style={styles.td}>{course.room}</td>
                                    <td style={styles.td}>{course.instructor}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Enrollment;