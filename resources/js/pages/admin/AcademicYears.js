import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AcademicYears = () => {
    const [academicYears, setAcademicYears] = useState([]);
    const [isAddingYear, setIsAddingYear] = useState(false);
    const [editingYear, setEditingYear] = useState(null);
    const [newYear, setNewYear] = useState({
        year_label: '',
        enrolled_students: '0',
        current: false,
        status: 'Active'
    });

    useEffect(() => {
        fetchAcademicYears();
    }, []);

    const fetchAcademicYears = async () => {
        try {
            const response = await axios.get('/api/academic-years');
            setAcademicYears(response.data);
        } catch (error) {
            console.error('Error fetching academic years:', error);
        }
    };

    const handleAdd = async () => {
        try {
            const response = await axios.post('/api/academic-years', newYear);
            setAcademicYears([...academicYears, response.data]);
            setIsAddingYear(false);
            setNewYear({
                year_label: '',
                enrolled_students: '0',
                current: false,
                status: 'Active'
            });
        } catch (error) {
            console.error('Error adding academic year:', error);
        }
    };

    const handleUpdate = async (id) => {
        try {
            const response = await axios.put(`/api/academic-years/${id}`, editingYear);
            setAcademicYears(academicYears.map(year => 
                year.id === id ? response.data : year
            ));
            setEditingYear(null);
        } catch (error) {
            console.error('Error updating academic year:', error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/api/academic-years/${id}`);
            setAcademicYears(academicYears.filter(year => year.id !== id));
        } catch (error) {
            console.error('Error deleting academic year:', error);
        }
    };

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
        currentBadge: {
            backgroundColor: '#e3f2fd',
            color: '#1976d2',
            padding: '0.25rem 0.75rem',
            borderRadius: '4px',
            fontSize: '0.875rem'
        },
        actionButton: {
            padding: '0.25rem 0.75rem',
            borderRadius: '4px',
            border: '1px solid',
            cursor: 'pointer',
            marginRight: '0.5rem',
            background: 'transparent'
        },
        formContainer: {
            marginBottom: '1rem',
            padding: '1rem',
            borderRadius: '4px',
            border: '1px solid #ced4da',
            backgroundColor: '#f8f9fa'
        },
        input: {
            flex: 1,
            padding: '0.75rem',
            borderRadius: '4px',
            border: '1px solid #ced4da',
            fontSize: '0.875rem',
            marginBottom: '1rem'
        },
        checkboxContainer: {
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1rem'
        },
        buttonGroup: {
            display: 'flex',
            gap: '1rem'
        },
        saveButton: {
            backgroundColor: '#28a745',
            borderColor: '#28a745',
            color: '#fff',
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500',
            border: 'none'
        },
        cancelButton: {
            backgroundColor: '#dc3545',
            borderColor: '#dc3545',
            color: '#fff',
            padding: '0.75rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500',
            border: 'none'
        },
        editButton: {
            padding: '0.25rem 0.75rem',
            borderRadius: '4px',
            border: '1px solid #007bff',
            cursor: 'pointer',
            marginRight: '0.5rem',
            backgroundColor: 'transparent',
            color: '#007bff'
        },
        deleteButton: {
            padding: '0.25rem 0.75rem',
            borderRadius: '4px',
            border: '1px solid #dc3545',
            cursor: 'pointer',
            backgroundColor: 'transparent',
            color: '#dc3545'
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Academic Year Management</h2>
                <p style={styles.subtitle}>Manage academic years and enrollment periods</p>
                <button 
                    style={styles.addButton}
                    onClick={() => setIsAddingYear(true)}
                >
                    + Add Academic Year
                </button>
            </div>

            {isAddingYear && (
                <div style={styles.formContainer}>
                    <input
                        type="text"
                        placeholder="Year Label (e.g., 2023-2024)"
                        value={newYear.year_label}
                        onChange={(e) => setNewYear({...newYear, year_label: e.target.value})}
                        style={styles.input}
                    />
                    <div style={styles.checkboxContainer}>
                        <label>
                            <input
                                type="checkbox"
                                checked={newYear.current}
                                onChange={(e) => setNewYear({...newYear, current: e.target.checked})}
                            />
                            Set as Current Year
                        </label>
                    </div>
                    <div style={styles.buttonGroup}>
                        <button onClick={handleAdd} style={styles.saveButton}>Save</button>
                        <button onClick={() => setIsAddingYear(false)} style={styles.cancelButton}>Cancel</button>
                    </div>
                </div>
            )}

            <div className="table-responsive">
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Year Label</th>
                            <th style={styles.th}>Enrolled Students</th>
                            <th style={styles.th}>Current</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {academicYears.map(year => (
                            <tr key={year.id}>
                                <td style={styles.td}>{year.id}</td>
                                <td style={styles.td}>
                                    {editingYear?.id === year.id ? (
                                        <input
                                            value={editingYear.year_label}
                                            onChange={(e) => setEditingYear({
                                                ...editingYear,
                                                year_label: e.target.value
                                            })}
                                            style={styles.input}
                                        />
                                    ) : year.year_label}
                                </td>
                                <td style={styles.td}>{year.enrolled_students}</td>
                                <td style={styles.td}>
                                    {year.current ? 'Current' : '-'}
                                </td>
                                <td style={styles.td}>{year.status}</td>
                                <td style={styles.td}>
                                    {editingYear?.id === year.id ? (
                                        <>
                                            <button onClick={() => handleUpdate(year.id)} style={styles.saveButton}>
                                                Save
                                            </button>
                                            <button onClick={() => setEditingYear(null)} style={styles.cancelButton}>
                                                Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button onClick={() => setEditingYear(year)} style={styles.editButton}>
                                                Edit
                                            </button>
                                            <button onClick={() => handleDelete(year.id)} style={styles.deleteButton}>
                                                Delete
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AcademicYears;