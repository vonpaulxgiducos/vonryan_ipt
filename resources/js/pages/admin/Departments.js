import React, { useState } from 'react';

const Departments = () => {
    const [departments] = useState([
        {
            id: 1,
            code: 'CSP',
            name: 'Computer Studies Program',
            facultyCount: 2,
            studentCount: 2,
            courseCount: 2,
            status: 'Active'
        },
        {
            id: 2,
            code: 'NP',
            name: 'Nursing Program',
            facultyCount: 1,
            studentCount: 1,
            courseCount: 1,
            status: 'Active'
        },
        {
            id: 3,
            code: 'ETP',
            name: 'Engineering and Technology Program',
            facultyCount: 0,
            studentCount: 0,
            courseCount: 1,
            status: 'Active'
        },
        {
            id: 4,
            code: 'TEP',
            name: 'Teachers Education Program',
            facultyCount: 0,
            studentCount: 0,
            courseCount: 1,
            status: 'Active'
        },
        {
            id: 5,
            code: 'ASP',
            name: 'Arts and Sciences Program',
            facultyCount: 0,
            studentCount: 0,
            courseCount: 1,
            status: 'Active'
        },
        {
            id: 6,
            code: 'BAP',
            name: 'Business Administration Program',
            facultyCount: 0,
            studentCount: 0,
            courseCount: 1,
            status: 'Active'
        },
        {
            id: 7,
            code: 'CJEP',
            name: 'Criminal Justice Education Program',
            facultyCount: 0,
            studentCount: 0,
            courseCount: 1,
            status: 'Active'
        },
        {
            id: 8,
            code: 'AP',
            name: 'Accountancy Program',
            facultyCount: 0,
            studentCount: 0,
            courseCount: 1,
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
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Department Management</h2>
                <p style={styles.subtitle}>Manage departments and organizational structure</p>
                <button 
                    style={styles.addButton}
                    onMouseOver={e => e.target.style.backgroundColor = '#333333'}
                    onMouseOut={e => e.target.style.backgroundColor = '#000000'}
                >
                    + Add Department
                </button>
            </div>

            <div className="table-responsive">
                <table className="table" style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Code</th>
                            <th style={styles.th}>Department Name</th>
                            <th style={styles.th}>Faculty Count</th>
                            <th style={styles.th}>Student Count</th>
                            <th style={styles.th}>Course Count</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map(dept => (
                            <tr key={dept.id}>
                                <td style={styles.td}>{dept.id}</td>
                                <td style={styles.td}>{dept.code}</td>
                                <td style={styles.td}>{dept.name}</td>
                                <td style={styles.td}>{dept.facultyCount}</td>
                                <td style={styles.td}>{dept.studentCount}</td>
                                <td style={styles.td}>{dept.courseCount}</td>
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

export default Departments;