import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Faculty = () => {
    const [faculty, setFaculty] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [isAddingFaculty, setIsAddingFaculty] = useState(false);
    const [editingFaculty, setEditingFaculty] = useState(null);
    const [formData, setFormData] = useState({
        faculty_id: '',
        employee_number: '',
        department_id: '',
        first_name: '',
        last_name: '',
        position: '',
        email: '',
        phone: '',
        status: 'Active'
    });

    useEffect(() => {
        fetchDepartments();
        fetchFaculty();
    }, []);

    const fetchDepartments = async () => {
        try {
            const response = await axios.get('/api/departments');
            setDepartments(response.data);
        } catch (error) {
            console.error('Error fetching departments:', error);
        }
    };

    const fetchFaculty = async () => {
        try {
            const response = await axios.get('/api/faculty');
            setFaculty(response.data);
        } catch (error) {
            console.error('Error fetching faculty:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingFaculty) {
                await axios.put(`/api/faculty/${editingFaculty.id}`, formData);
            } else {
                await axios.post('/api/faculty', formData);
            }
            fetchFaculty();
            resetForm();
        } catch (error) {
            console.error('Error saving faculty:', error);
            alert(error.response?.data?.message || 'Error saving faculty member');
        }
    };

    const handleEdit = (faculty) => {
        setEditingFaculty(faculty);
        setFormData({
            faculty_id: faculty.faculty_id,
            employee_number: faculty.employee_number,
            department_id: faculty.department_id,
            first_name: faculty.first_name,
            last_name: faculty.last_name,
            position: faculty.position,
            email: faculty.email,
            phone: faculty.phone,
            status: faculty.status
        });
        setIsAddingFaculty(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this faculty member?')) {
            try {
                await axios.delete(`/api/faculty/${id}`);
                fetchFaculty();
            } catch (error) {
                console.error('Error deleting faculty:', error);
                alert(error.response?.data?.message || 'Error deleting faculty member');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            faculty_id: '',
            employee_number: '',
            department_id: '',
            first_name: '',
            last_name: '',
            position: '',
            email: '',
            phone: '',
            status: 'Active'
        });
        setEditingFaculty(null);
        setIsAddingFaculty(false);
    };

    const filteredFaculty = selectedDepartment
        ? faculty.filter(f => f.department_id.toString() === selectedDepartment)
        : faculty;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Faculty Management</h2>
                <button 
                    style={styles.addButton}
                    onClick={() => setIsAddingFaculty(true)}
                >
                    Add New Faculty
                </button>
            </div>

            {isAddingFaculty && (
                <div style={styles.formContainer}>
                    <h3>{editingFaculty ? 'Edit Faculty' : 'Add New Faculty'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6">
                                <input
                                    type="text"
                                    style={styles.input}
                                    placeholder="Faculty ID"
                                    value={formData.faculty_id}
                                    onChange={(e) => setFormData({...formData, faculty_id: e.target.value})}
                                    required
                                    disabled={editingFaculty}
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    type="text"
                                    style={styles.input}
                                    placeholder="Employee Number"
                                    value={formData.employee_number}
                                    onChange={(e) => setFormData({...formData, employee_number: e.target.value})}
                                    required
                                    disabled={editingFaculty}
                                />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6">
                                <input
                                    type="text"
                                    style={styles.input}
                                    placeholder="First Name"
                                    value={formData.first_name}
                                    onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    type="text"
                                    style={styles.input}
                                    placeholder="Last Name"
                                    value={formData.last_name}
                                    onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                                    required
                                />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6">
                                <select
                                    style={styles.input}
                                    value={formData.department_id}
                                    onChange={(e) => setFormData({...formData, department_id: e.target.value})}
                                    required
                                >
                                    <option value="">Select Department</option>
                                    {departments.map(dept => (
                                        <option key={dept.id} value={dept.id}>
                                            {dept.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-6">
                                <input
                                    type="text"
                                    style={styles.input}
                                    placeholder="Position"
                                    value={formData.position}
                                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                                    required
                                />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6">
                                <input
                                    type="email"
                                    style={styles.input}
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="col-md-6">
                                <input
                                    type="text"
                                    style={styles.input}
                                    placeholder="Phone"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    required
                                />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6">
                                <select
                                    style={styles.input}
                                    value={formData.status}
                                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                                    required
                                >
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>

                        <div style={styles.buttonGroup}>
                            <button type="submit" style={styles.saveButton}>
                                {editingFaculty ? 'Update' : 'Save'}
                            </button>
                            <button 
                                type="button" 
                                style={styles.cancelButton}
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div style={styles.departmentButtons}>
                <button
                    style={{
                        ...styles.departmentButton,
                        ...(selectedDepartment === '' && styles.activeButton)
                    }}
                    onClick={() => setSelectedDepartment('')}
                >
                    All Departments
                </button>
                {departments.map(dept => (
                    <button
                        key={dept.id}
                        style={{
                            ...styles.departmentButton,
                            ...(selectedDepartment === dept.id.toString() && styles.activeButton)
                        }}
                        onClick={() => setSelectedDepartment(dept.id.toString())}
                    >
                        {dept.code}
                    </button>
                ))}
            </div>

            <div className="table-responsive">
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Faculty ID</th>
                            <th style={styles.th}>Name</th>
                            <th style={styles.th}>Department</th>
                            <th style={styles.th}>Position</th>
                            <th style={styles.th}>Email</th>
                            <th style={styles.th}>Phone</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredFaculty.map(faculty => (
                            <tr key={faculty.id}>
                                <td style={styles.td}>{faculty.faculty_id}</td>
                                <td style={styles.td}>{`${faculty.first_name} ${faculty.last_name}`}</td>
                                <td style={styles.td}>
                                    {departments.find(d => d.id === faculty.department_id)?.code || 'N/A'}
                                </td>
                                <td style={styles.td}>{faculty.position}</td>
                                <td style={styles.td}>{faculty.email}</td>
                                <td style={styles.td}>{faculty.phone}</td>
                                <td style={styles.td}>{faculty.status}</td>
                                <td style={styles.td}>
                                    <button
                                        style={styles.editButton}
                                        onClick={() => handleEdit(faculty)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        style={styles.deleteButton}
                                        onClick={() => handleDelete(faculty.id)}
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
    actionButton: {
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        border: '1px solid',
        cursor: 'pointer',
        marginRight: '0.5rem',
        background: 'transparent'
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
    },
    formContainer: {
        marginBottom: '2rem',
        padding: '1.5rem',
        borderRadius: '8px',
        backgroundColor: '#f8f9fa',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    input: {
        width: '100%',
        padding: '0.75rem',
        border: '1px solid #ced4da',
        borderRadius: '4px',
        marginBottom: '1rem'
    },
    buttonGroup: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '1rem'
    },
    saveButton: {
        backgroundColor: '#007bff',
        color: '#ffffff',
        border: 'none',
        padding: '0.75rem 1.5rem',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        fontWeight: '500'
    },
    cancelButton: {
        backgroundColor: '#6c757d',
        color: '#ffffff',
        border: 'none',
        padding: '0.75rem 1.5rem',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        fontWeight: '500'
    },
    editButton: {
        backgroundColor: '#007bff',
        color: '#ffffff',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        fontWeight: '500',
        marginRight: '0.5rem'
    },
    deleteButton: {
        backgroundColor: '#dc3545',
        color: '#ffffff',
        border: 'none',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        fontWeight: '500'
    }
};

export default Faculty;