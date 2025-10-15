import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Students = () => {
    const [students, setStudents] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [isAddingStudent, setIsAddingStudent] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);
    const [formData, setFormData] = useState({
        student_id: '',
        department_id: '',
        course_id: '',
        first_name: '',
        last_name: '',
        year_level: '',
        email: '',
        phone: '',
        status: 'Active'
    });

    useEffect(() => {
        fetchDepartments();
        fetchCourses();
        fetchStudents();
    }, []);

    const fetchDepartments = async () => {
        try {
            const response = await axios.get('/api/departments');
            setDepartments(response.data);
            if (response.data.length > 0) {
                setSelectedDepartment(response.data[0].id);
            }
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

    const fetchStudents = async () => {
        try {
            const response = await axios.get('/api/students');
            setStudents(response.data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validate all required fields
        if (!formData.student_id || !formData.department_id || !formData.course_id || 
            !formData.first_name || !formData.last_name || !formData.year_level || 
            !formData.email || !formData.phone) {
            alert('Please fill in all required fields');
            return;
        }

        try {
            const response = await axios({
                method: editingStudent ? 'PUT' : 'POST',
                url: editingStudent 
                    ? `/api/students/${editingStudent.id}` 
                    : '/api/students',
                data: formData,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            });

            if (response.status === 201 || response.status === 200) {
                fetchStudents();
                resetForm();
                setIsAddingStudent(false);
                setEditingStudent(null);
            }
        } catch (error) {
            console.error('Error:', error.response?.data || error.message);
            alert(error.response?.data?.message || 'An error occurred');
        }
    };

    const handleEdit = (student) => {
        setEditingStudent(student);
        setFormData({
            student_id: student.student_id,
            department_id: student.department_id,
            course_id: student.course_id,
            first_name: student.first_name,
            last_name: student.last_name,
            year_level: student.year_level,
            email: student.email,
            phone: student.phone,
            status: student.status
        });
        setIsAddingStudent(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await axios.delete(`/api/students/${id}`);
                fetchStudents();
            } catch (error) {
                console.error('Error deleting student:', error);
            }
        }
    };

    const resetForm = () => {
        setFormData({
            student_id: '',
            department_id: '',
            course_id: '',
            first_name: '',
            last_name: '',
            year_level: '',
            email: '',
            phone: '',
            status: 'Active'
        });
        setEditingStudent(null);
        setIsAddingStudent(false);
    };

    // Add this new function to filter courses by department
    const filteredCourses = () => {
        if (!formData.department_id) return courses;
        return courses.filter(course => course.department_id.toString() === formData.department_id.toString());
    };

    // Update the department selection handler
    const handleDepartmentChange = (e) => {
        const deptId = e.target.value;
        setFormData({
            ...formData,
            department_id: deptId,
            course_id: '' // Reset course selection when department changes
        });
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
        },
        formContainer: {
            backgroundColor: '#f8f9fa',
            padding: '1.5rem',
            borderRadius: '8px',
            marginBottom: '2rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        },
        input: {
            padding: '0.75rem',
            border: '1px solid #ced4da',
            borderRadius: '4px',
            width: '100%',
            marginBottom: '1rem'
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
            backgroundColor: '#6c757d',
            color: '#fff',
            border: 'none',
            padding: '0.75rem 1.5rem',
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
                <h2 style={styles.title}>Student Management</h2>
                <button 
                    style={styles.addButton}
                    onClick={() => setIsAddingStudent(true)}
                >
                    Add New Student
                </button>
            </div>

            {isAddingStudent && (
                <div style={styles.formContainer}>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Student ID"
                                name="student_id"
                                value={formData.student_id}
                                onChange={(e) => setFormData({...formData, student_id: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group mb-3">
                            <select
                                className="form-control"
                                value={formData.department_id}
                                onChange={handleDepartmentChange}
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
                        <div className="form-group mb-3">
                            <select
                                className="form-control"
                                value={formData.course_id}
                                onChange={(e) => setFormData({...formData, course_id: e.target.value})}
                                required
                                disabled={!formData.department_id} // Disable if no department selected
                            >
                                <option value="">Select Course</option>
                                {filteredCourses().map(course => (
                                    <option key={course.id} value={course.id}>
                                        {course.code} - {course.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="First Name"
                                name="first_name"
                                value={formData.first_name}
                                onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Last Name"
                                name="last_name"
                                value={formData.last_name}
                                onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Year Level"
                                name="year_level"
                                value={formData.year_level}
                                onChange={(e) => setFormData({...formData, year_level: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email"
                                name="email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Phone"
                                name="phone"
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <select
                                className="form-control"
                                name="status"
                                value={formData.status}
                                onChange={(e) => setFormData({...formData, status: e.target.value})}
                                required
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary">
                            {editingStudent ? 'Update' : 'Add'} Student
                        </button>
                    </form>
                </div>
            )}

            <div style={styles.departmentButtons}>
                {departments.map(dept => (
                    <button
                        key={dept.id}
                        style={{
                            ...styles.departmentButton,
                            ...(selectedDepartment === dept.id ? styles.activeButton : {})
                        }}
                        onClick={() => setSelectedDepartment(dept.id)}
                    >
                        {dept.name}
                    </button>
                ))}
            </div>

            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>Student ID</th>
                        <th style={styles.th}>Name</th>
                        <th style={styles.th}>Department</th>
                        <th style={styles.th}>Course</th>
                        <th style={styles.th}>Year Level</th>
                        <th style={styles.th}>Status</th>
                        <th style={styles.th}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students
                        .filter(student => !selectedDepartment || student.department_id === selectedDepartment)
                        .map(student => (
                            <tr key={student.id}>
                                <td style={styles.td}>{student.student_id}</td>
                                <td style={styles.td}>{`${student.first_name} ${student.last_name}`}</td>
                                <td style={styles.td}>{student.department?.name}</td>
                                <td style={styles.td}>{student.course?.name}</td>
                                <td style={styles.td}>{student.year_level}</td>
                                <td style={styles.td}>{student.status}</td>
                                <td style={styles.td}>
                                    <button
                                        style={styles.editButton}
                                        onClick={() => handleEdit(student)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        style={styles.deleteButton}
                                        onClick={() => handleDelete(student.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    );
};

export default Students;