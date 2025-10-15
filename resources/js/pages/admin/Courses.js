import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [isAddingCourse, setIsAddingCourse] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [formData, setFormData] = useState({
        code: '',
        name: '',
        department_id: '',
        units: '',
        status: 'Active'
    });

    // Fetch departments and courses on component mount
    useEffect(() => {
        fetchDepartments();
        fetchCourses();
    }, []);

    const fetchDepartments = async () => {
        try {
            const response = await axios.get('/api/departments');
            setDepartments(response.data);
        } catch (error) {
            console.error('Error fetching departments:', error);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await axios.get('/api/courses');
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingCourse) {
                await axios.put(`/api/courses/${editingCourse.id}`, formData);
            } else {
                await axios.post('/api/courses', formData);
            }
            fetchCourses();
            resetForm();
        } catch (error) {
            console.error('Error saving course:', error);
            alert(error.response?.data?.message || 'Error saving course');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            try {
                await axios.delete(`/api/courses/${id}`);
                fetchCourses();
            } catch (error) {
                console.error('Error deleting course:', error);
                alert(error.response?.data?.message || 'Error deleting course');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            code: '',
            name: '',
            department_id: '',
            units: '',
            status: 'Active'
        });
        setEditingCourse(null);
        setIsAddingCourse(false);
    };

    const handleEdit = (course) => {
        setFormData({
            code: course.code,
            name: course.name,
            department_id: course.department_id,
            units: course.units,
            status: course.status
        });
        setEditingCourse(course);
        setIsAddingCourse(true);
    };

    const filteredCourses = selectedDepartment 
        ? courses.filter(course => course.department_id.toString() === selectedDepartment)
        : courses;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Courses Management</h2>
                <button 
                    style={styles.addButton}
                    onClick={() => setIsAddingCourse(true)}
                >
                    Add New Course
                </button>
            </div>

            {isAddingCourse && (
                <div style={styles.formContainer}>
                    <h3>{editingCourse ? 'Edit Course' : 'Add New Course'}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <input
                                type="text"
                                style={styles.input}
                                placeholder="Course Code"
                                value={formData.code}
                                onChange={(e) => setFormData({...formData, code: e.target.value})}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <input
                                type="text"
                                style={styles.input}
                                placeholder="Course Name"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                required
                            />
                        </div>
                        <div className="mb-3">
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
                        <div className="mb-3">
                            <input
                                type="number"
                                style={styles.input}
                                placeholder="Units"
                                value={formData.units}
                                onChange={(e) => setFormData({...formData, units: e.target.value})}
                                required
                            />
                        </div>
                        <div className="mb-3">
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
                        <div style={styles.buttonGroup}>
                            <button type="submit" style={styles.saveButton}>
                                {editingCourse ? 'Update' : 'Save'}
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
                            <th style={styles.th}>Code</th>
                            <th style={styles.th}>Name</th>
                            <th style={styles.th}>Department</th>
                            <th style={styles.th}>Units</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCourses.map(course => (
                            <tr key={course.id}>
                                <td style={styles.td}>{course.code}</td>
                                <td style={styles.td}>{course.name}</td>
                                <td style={styles.td}>
                                    {departments.find(d => d.id === course.department_id)?.code || 'N/A'}
                                </td>
                                <td style={styles.td}>{course.units}</td>
                                <td style={styles.td}>{course.status}</td>
                                <td style={styles.td}>
                                    <button
                                        style={styles.editButton}
                                        onClick={() => handleEdit(course)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        style={styles.deleteButton}
                                        onClick={() => handleDelete(course.id)}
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

// Add the styles object here (keep your existing styles)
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
        borderRadius: '4px',
        border: '1px solid #ced4da',
        marginBottom: '1rem',
        fontSize: '1rem'
    },
    buttonGroup: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '1rem'
    },
    saveButton: {
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        padding: '0.75rem 1.5rem',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        fontWeight: '500'
    },
    cancelButton: {
        backgroundColor: '#dc3545',
        color: '#fff',
        border: 'none',
        padding: '0.75rem 1.5rem',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        fontWeight: '500'
    },
    editButton: {
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        border: '1px solid #007bff',
        cursor: 'pointer',
        background: 'transparent',
        color: '#007bff',
        transition: 'all 0.3s ease'
    },
    deleteButton: {
        padding: '0.25rem 0.75rem',
        borderRadius: '4px',
        border: '1px solid #dc3545',
        cursor: 'pointer',
        background: 'transparent',
        color: '#dc3545',
        transition: 'all 0.3s ease'
    }
};

export default Courses;