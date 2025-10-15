import React, { useState } from 'react';

const Courses = () => {
    const [selectedDepartment, setSelectedDepartment] = useState('CSP');
    const [courses] = useState([
        // Computer Studies Program Courses
        {
            id: 1,
            code: 'BSCS',
            name: 'Bachelor of Science in Computer Science',
            department: 'CSP',
            enrolledStudents: 2,
            status: 'Active'
        },
        {
            id: 2,
            code: 'BSIT',
            name: 'Bachelor of Science in Information Technology',
            department: 'CSP',
            enrolledStudents: 1,
            status: 'Active'
        },
        {
            id: 3,
            code: 'BSIS',
            name: 'Bachelor of Science in Information Systems',
            department: 'CSP',
            enrolledStudents: 0,
            status: 'Active'
        },
        {
            id: 4,
            code: 'BSCE',
            name: 'Bachelor of Science in Computer Engineering',
            department: 'CSP',
            enrolledStudents: 0,
            status: 'Active'
        },
        // Nursing Program Courses
        {
            id: 5,
            code: 'BSN',
            name: 'Bachelor of Science in Nursing',
            department: 'NP',
            enrolledStudents: 0,
            status: 'Active'
        },
        // Engineering and Technology Program Courses
        {
            id: 6,
            code: 'BSEE',
            name: 'Bachelor of Science in Electrical Engineering',
            department: 'ETP',
            enrolledStudents: 0,
            status: 'Active'
        },
        // Teachers Education Program Courses
        {
            id: 7,
            code: 'BEED',
            name: 'Bachelor of Elementary Education',
            department: 'TEP',
            enrolledStudents: 0,
            status: 'Active'
        },
        {
            id: 8,
            code: 'BSED',
            name: 'Bachelor of Secondary Education',
            department: 'TEP',
            enrolledStudents: 0,
            status: 'Active'
        },
        // Arts and Sciences Program Courses
        {
            id: 9,
            code: 'ABENG',
            name: 'Bachelor of Arts in English',
            department: 'ASP',
            enrolledStudents: 0,
            status: 'Active'
        },
        // Business Administration Program Courses
        {
            id: 10,
            code: 'BSBA',
            name: 'Bachelor of Science in Business Administration',
            department: 'BAP',
            enrolledStudents: 0,
            status: 'Active'
        },
        // Criminal Justice Education Program Courses
        {
            id: 11,
            code: 'BSCRIM',
            name: 'Bachelor of Science in Criminology',
            department: 'CJEP',
            enrolledStudents: 0,
            status: 'Active'
        },
        // Accountancy Program Courses
        {
            id: 12,
            code: 'BSA',
            name: 'Bachelor of Science in Accountancy',
            department: 'AP',
            enrolledStudents: 0,
            status: 'Active'
        }
    ]);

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
        subtitle: {
            color: '#666',
            marginBottom: '1rem'
        },
        addButton: {
            backgroundColor: '#000000',
            color: '#fff',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500'
        },
        table: {
            width: '100%',
            marginTop: '1rem',
            borderCollapse: 'collapse'
        },
        th: {
            backgroundColor: '#f8f9fa',
            padding: '1rem',
            textAlign: 'left',
            borderBottom: '2px solid #dee2e6'
        },
        td: {
            padding: '1rem',
            borderBottom: '1px solid #dee2e6'
        },
        actionButton: {
            padding: '0.25rem 0.75rem',
            borderRadius: '4px',
            border: '1px solid',
            cursor: 'pointer',
            marginRight: '0.5rem',
            background: 'transparent'
        },
        departmentButtons: {
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: '2rem'
        },
        departmentButton: {
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            border: '1px solid #000000',
            cursor: 'pointer',
            background: 'transparent',
            transition: 'all 0.3s ease'
        },
        activeButton: {
            backgroundColor: '#000000',
            color: '#ffffff'
        }
    };

    const departments = [
        { code: 'CSP', name: 'Computer Studies Program' },
        { code: 'NP', name: 'Nursing Program' },
        { code: 'ETP', name: 'Engineering and Technology Program' },
        { code: 'TEP', name: 'Teachers Education Program' },
        { code: 'ASP', name: 'Arts and Sciences Program' },
        { code: 'BAP', name: 'Business Administration Program' },
        { code: 'CJEP', name: 'Criminal Justice Education Program' },
        { code: 'AP', name: 'Accountancy Program' }
    ];

    const filteredCourses = courses.filter(course => course.department === selectedDepartment);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Course Management</h2>
                <p style={styles.subtitle}>Manage academic courses and programs</p>
            </div>

            <div style={styles.departmentButtons}>
                {departments.map(dept => (
                    <button
                        key={dept.code}
                        style={{
                            ...styles.departmentButton,
                            ...(selectedDepartment === dept.code ? styles.activeButton : {})
                        }}
                        onClick={() => setSelectedDepartment(dept.code)}
                        onMouseOver={e => {
                            if (selectedDepartment !== dept.code) {
                                e.target.style.backgroundColor = '#f0f0f0';
                            }
                        }}
                        onMouseOut={e => {
                            if (selectedDepartment !== dept.code) {
                                e.target.style.backgroundColor = 'transparent';
                            }
                        }}
                    >
                        {dept.name}
                    </button>
                ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3>{departments.find(d => d.code === selectedDepartment)?.name} Courses</h3>
                <button 
                    style={styles.addButton}
                    onMouseOver={e => e.target.style.backgroundColor = '#333333'}
                    onMouseOut={e => e.target.style.backgroundColor = '#000000'}
                >
                    + Add {selectedDepartment} Course
                </button>
            </div>

            <div className="table-responsive">
                <table className="table" style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Code</th>
                            <th style={styles.th}>Course Name</th>
                            <th style={styles.th}>Enrolled Students</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCourses.map(course => (
                            <tr key={course.id}>
                                <td style={styles.td}>{course.id}</td>
                                <td style={styles.td}>{course.code}</td>
                                <td style={styles.td}>{course.name}</td>
                                <td style={styles.td}>{course.enrolledStudents}</td>
                                <td style={styles.td}>
                                    <span className="text-success">Active</span>
                                </td>
                                <td style={styles.td}>
                                    <button 
                                        className="btn btn-sm btn-outline-primary me-2"
                                        style={{...styles.actionButton, borderColor: '#007bff', color: '#007bff'}}
                                        onMouseOver={e => {
                                            e.target.style.backgroundColor = '#007bff';
                                            e.target.style.color = '#fff';
                                        }}
                                        onMouseOut={e => {
                                            e.target.style.backgroundColor = 'transparent';
                                            e.target.style.color = '#007bff';
                                        }}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="btn btn-sm btn-outline-danger"
                                        style={{...styles.actionButton, borderColor: '#dc3545', color: '#dc3545'}}
                                        onMouseOver={e => {
                                            e.target.style.backgroundColor = '#dc3545';
                                            e.target.style.color = '#fff';
                                        }}
                                        onMouseOut={e => {
                                            e.target.style.backgroundColor = 'transparent';
                                            e.target.style.color = '#dc3545';
                                        }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Courses;