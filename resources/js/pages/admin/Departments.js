import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Departments = () => {
    const [departments, setDepartments] = useState([]);
    const [error, setError] = useState(null);
    const [isAddingDepartment, setIsAddingDepartment] = useState(false);
    const [newDepartment, setNewDepartment] = useState({ code: '', name: '', status: 'Active' });
    const [editingDepartment, setEditingDepartment] = useState(null);

    useEffect(() => {
        fetchDepartments();
    }, []);

    const fetchDepartments = async () => {
        try {
            const response = await axios.get('/api/departments');
            setDepartments(response.data);
        } catch (err) {
            setError('Failed to fetch departments');
            console.error(err);
        }
    };

    const handleAddDepartment = async () => {
        try {
            const response = await axios.post('/api/departments', newDepartment);
            setDepartments([...departments, response.data]);
            setIsAddingDepartment(false);
            setNewDepartment({ code: '', name: '', status: 'Active' });
        } catch (err) {
            setError('Failed to add department');
            console.error(err);
        }
    };

    const handleUpdateDepartment = async () => {
        if (!editingDepartment) return;
        
        try {
            const response = await axios.put(`/api/departments/${editingDepartment.id}`, editingDepartment);
            setDepartments(departments.map(dept => 
                dept.id === editingDepartment.id ? response.data : dept
            ));
            setEditingDepartment(null);
        } catch (err) {
            setError('Failed to update department');
            console.error(err);
        }
    };

    const handleDeleteDepartment = async (id) => {
        if (!window.confirm('Are you sure you want to delete this department?')) return;
        
        try {
            await axios.delete(`/api/departments/${id}`);
            setDepartments(departments.filter(dept => dept.id !== id));
        } catch (err) {
            setError('Failed to delete department');
            console.error(err);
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
        formContainer: {
            marginBottom: '1.5rem',
            padding: '1rem',
            borderRadius: '4px',
            backgroundColor: '#f8f9fa',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        },
        input: {
            width: '100%',
            padding: '0.5rem',
            marginBottom: '1rem',
            borderRadius: '4px',
            border: '1px solid #ced4da'
        },
        buttonGroup: {
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '0.5rem'
        },
        saveButton: {
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500'
        },
        cancelButton: {
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500'
        },
        editButton: {
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500'
        },
        deleteButton: {
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            fontWeight: '500'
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
                    onClick={() => setIsAddingDepartment(true)}
                >
                    + Add Department
                </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {isAddingDepartment && (
                <div style={styles.formContainer}>
                    <input
                        type="text"
                        placeholder="Department Code"
                        value={newDepartment.code}
                        onChange={e => setNewDepartment({...newDepartment, code: e.target.value})}
                        style={styles.input}
                    />
                    <input
                        type="text"
                        placeholder="Department Name"
                        value={newDepartment.name}
                        onChange={e => setNewDepartment({...newDepartment, name: e.target.value})}
                        style={styles.input}
                    />
                    <div style={styles.buttonGroup}>
                        <button onClick={handleAddDepartment} style={styles.saveButton}>Save</button>
                        <button onClick={() => setIsAddingDepartment(false)} style={styles.cancelButton}>Cancel</button>
                    </div>
                </div>
            )}

            <div className="table-responsive">
                <table className="table" style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>ID</th>
                            <th style={styles.th}>Code</th>
                            <th style={styles.th}>Department Name</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map(dept => (
                            <tr key={dept.id}>
                                <td style={styles.td}>{dept.id}</td>
                                <td style={styles.td}>
                                    {editingDepartment?.id === dept.id ? (
                                        <input
                                            type="text"
                                            value={editingDepartment.code}
                                            onChange={e => setEditingDepartment({
                                                ...editingDepartment,
                                                code: e.target.value
                                            })}
                                            style={styles.input}
                                        />
                                    ) : dept.code}
                                </td>
                                <td style={styles.td}>
                                    {editingDepartment?.id === dept.id ? (
                                        <input
                                            type="text"
                                            value={editingDepartment.name}
                                            onChange={e => setEditingDepartment({
                                                ...editingDepartment,
                                                name: e.target.value
                                            })}
                                            style={styles.input}
                                        />
                                    ) : dept.name}
                                </td>
                                <td style={styles.td}>
                                    {editingDepartment?.id === dept.id ? (
                                        <select
                                            value={editingDepartment.status}
                                            onChange={e => setEditingDepartment({
                                                ...editingDepartment,
                                                status: e.target.value
                                            })}
                                            style={styles.input}
                                        >
                                            <option value="Active">Active</option>
                                            <option value="Inactive">Inactive</option>
                                        </select>
                                    ) : (
                                        <span className={`text-${dept.status === 'Active' ? 'success' : 'danger'}`}>
                                            {dept.status}
                                        </span>
                                    )}
                                </td>
                                <td style={styles.td}>
                                    {editingDepartment?.id === dept.id ? (
                                        <>
                                            <button onClick={handleUpdateDepartment} style={styles.saveButton}>Save</button>
                                            <button onClick={() => setEditingDepartment(null)} style={styles.cancelButton}>Cancel</button>
                                        </>
                                    ) : (
                                        <>
                                            <button onClick={() => setEditingDepartment(dept)} style={styles.editButton}>Edit</button>
                                            <button onClick={() => handleDeleteDepartment(dept.id)} style={styles.deleteButton}>Delete</button>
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

export default Departments;