import React from 'react';

const AcademicDetails = () => {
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
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
        },
        label: {
            color: '#666',
            fontSize: '0.9rem',
            marginBottom: '0.25rem'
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
                <h2 style={styles.title}>Academic Details</h2>
            </div>

            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Current Academic Status</h3>
                <div style={styles.grid}>
                    <div>
                        <p style={styles.label}>Program</p>
                        <p style={styles.value}>Bachelor of Science in Computer Science</p>
                    </div>
                    <div>
                        <p style={styles.label}>Year Level</p>
                        <p style={styles.value}>Third Year</p>
                    </div>
                    <div>
                        <p style={styles.label}>Academic Year</p>
                        <p style={styles.value}>2025-2026</p>
                    </div>
                    <div>
                        <p style={styles.label}>Semester</p>
                        <p style={styles.value}>First Semester</p>
                    </div>
                </div>
            </div>

            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Academic Performance</h3>
                <div style={styles.grid}>
                    <div>
                        <p style={styles.label}>Current GPA</p>
                        <p style={styles.value}>3.75</p>
                    </div>
                    <div>
                        <p style={styles.label}>Units Completed</p>
                        <p style={styles.value}>85</p>
                    </div>
                    <div>
                        <p style={styles.label}>Units Enrolled</p>
                        <p style={styles.value}>21</p>
                    </div>
                    <div>
                        <p style={styles.label}>Academic Standing</p>
                        <p style={styles.value}>Good Standing</p>
                    </div>
                </div>
            </div>

            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Department Information</h3>
                <div style={styles.grid}>
                    <div>
                        <p style={styles.label}>Department</p>
                        <p style={styles.value}>Computer Studies Department</p>
                    </div>
                    <div>
                        <p style={styles.label}>Program Coordinator</p>
                        <p style={styles.value}>Dr. John Smith</p>
                    </div>
                    <div>
                        <p style={styles.label}>Academic Advisor</p>
                        <p style={styles.value}>Prof. Mary Johnson</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AcademicDetails;