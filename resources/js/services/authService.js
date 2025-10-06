const defaultCredentials = {
    admin: {
        email: 'admin@urios.edu.ph',
        password: 'admin123'
    },
    faculty: {
        facultyId: 'FAC001',
        password: 'faculty123'
    },
    student: {
        studentId: 'STU001',
        password: 'student123'
    }
};

export const validateCredentials = (role, credentials) => {
    switch(role) {
        case 'admin':
            return credentials.email === defaultCredentials.admin.email && 
                   credentials.password === defaultCredentials.admin.password;
        case 'faculty':
            return credentials.facultyId === defaultCredentials.faculty.facultyId && 
                   credentials.password === defaultCredentials.faculty.password;
        case 'student':
            return credentials.studentId === defaultCredentials.student.studentId && 
                   credentials.password === defaultCredentials.student.password;
        default:
            return false;
    }
};