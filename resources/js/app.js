import './bootstrap';
require('./bootstrap');

import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StudentNavbar from './components/StudentNavbar';

// Auth Components
import AuthSelection from './components/auth/AuthSelection'; // New component
import AdminLogin from './components/auth/AdminLogin';
import FacultyLogin from './components/auth/FacultyLogin';
import StudentLogin from './components/auth/StudentLogin';

// Protected Routes
import ProtectedRoute from './components/ProtectedRoute'; // You'll need to create this

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import ContactManager from './pages/ContactManager';
import AdminDashboard from './pages/auth/AdminDashboard';
import FacultyDashboard from './pages/auth/FacultyDashboard';
import StudentDashboard from './pages/auth/StudentDashboard';
import Students from './pages/admin/Students';
import Faculty from './pages/admin/Faculty';    
import Departments from './pages/admin/Departments';
import Courses from './pages/admin/Courses';
import AcademicYears from './pages/admin/AcademicYears';
import MyProfile from './pages/admin/MyProfile';
import StudentPersonalInfo from './pages/student/PersonalInfo';
import StudentAcademicDetails from './pages/student/AcademicDetails';
import StudentEnrollment from './pages/student/Enrollment';

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    {/* Auth Routes - No Navbar */}
                    <Route path="/" element={<AuthSelection />} />
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/faculty/login" element={<FacultyLogin />} />
                    <Route path="/student/login" element={<StudentLogin />} />

                    {/* Student Routes */}
                    <Route path="/dashboard/student/*" element={
                        <>
                            <StudentNavbar />
                            <main className="container mt-4">
                                <Routes>
                                    <Route index element={<StudentDashboard />} />
                                    <Route path="personal-info" element={<StudentPersonalInfo />} />
                                    <Route path="academic-details" element={<StudentAcademicDetails />} />
                                    <Route path="enrollment" element={<StudentEnrollment />} />
                                </Routes>
                            </main>
                            <Footer />
                        </>
                    } />

                    {/* Protected Routes - With Navbar */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard" element={
                            <>
                                <Navbar />
                                <main className="container mt-4">
                                    <AdminDashboard />
                                </main>
                                <Footer />
                            </>
                        } />
                        
                        <Route path="/dashboard/*" element={
                            <>
                                <Navbar />
                                <main className="container mt-4">
                                    <Routes>
                                        <Route path="/students" element={<Students />} />
                                        <Route path="/faculty" element={<Faculty />} />
                                        <Route path="/departments" element={<Departments />} />
                                        <Route path="/courses" element={<Courses />} />
                                        <Route path="/academic-years" element={<AcademicYears />} />
                                        <Route path="/my-profile" element={<MyProfile />} />
                                    </Routes>
                                </main>
                                <Footer />
                            </>
                        } />
                    </Route>
                </Routes>
            </div>
        </Router>
    );
}

if (document.getElementById('app')) {
    ReactDOM.render(<App />, document.getElementById('app'));
}
