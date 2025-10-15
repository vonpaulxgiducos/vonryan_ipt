import React, { useState } from 'react';

const Students = () => {
    const [selectedDepartment, setSelectedDepartment] = useState('CSP');
    const [students] = useState([
        {
            id: '25100000001',
            name: 'Von Giducos',
            department: 'CSP',
            course: 'BSCS',
            yearLevel: 'Year 3',
            academicYear: '2025-2026',
            status: 'Active'
        },
        {
            id: '25100000002',
            name: 'Ryan Rosales',
            department: 'CSP',
            course: 'BSCS',
            yearLevel: 'Year 2',
            academicYear: '2025-2026',
            status: 'Active'
        },
        {
            id: '25100000003',
            name: 'Bob Wilson',
            department: 'CSP',
            course: 'BSIT',
            yearLevel: 'Year 4',
            academicYear: '2025-2026',
            status: 'Active'
        }
    ]);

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
            backgroundColor: '#000000', // Changed from #6c63ff
            color: '#fff',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500'
        },
        searchContainer: {
            marginBottom: '1rem'
        },
        searchInput: {
            padding: '0.5rem',
            border: '1px solid #ddd',
            borderRadius: '4px',
            width: '100%',
            maxWidth: '300px'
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
        status: {
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.875rem',
            fontWeight: '500'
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

    const filteredStudents = students.filter(student => student.department === selectedDepartment);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Student Management</h2>
                <p style={styles.subtitle}>Manage student profiles and enrollment</p>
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
                <h3>{departments.find(d => d.code === selectedDepartment)?.name} Students</h3>
                <button 
                    style={styles.addButton}
                    onMouseOver={e => e.target.style.backgroundColor = '#333333'}
                    onMouseOut={e => e.target.style.backgroundColor = '#000000'}
                >
                    + Add {selectedDepartment} Student
                </button>
            </div>

            <div style={styles.searchContainer}>
                <input
                    type="text"
                    placeholder={`Search ${selectedDepartment} students...`}
                    style={styles.searchInput}
                />
            </div>

            <div className="table-responsive">
                <table className="table" style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Student ID</th>
                            <th style={styles.th}>Name</th>
                            <th style={styles.th}>Course</th>
                            <th style={styles.th}>Year Level</th>
                            <th style={styles.th}>Academic Year</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.map(student => (
                            <tr key={student.id}>
                                <td style={styles.td}>{student.id}</td>
                                <td style={styles.td}>{student.name}</td>
                                <td style={styles.td}>{student.course}</td>
                                <td style={styles.td}>{student.yearLevel}</td>
                                <td style={styles.td}>{student.academicYear}</td>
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

export default Students;