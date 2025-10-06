import './bootstrap';
require('./bootstrap');

import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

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

                    {/* Protected Routes - With Navbar */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/dashboard/*" element={
                            <>
                                <Navbar />
                                <main className="container mt-4">
                                    <Routes>
                                        <Route path="/" element={<Home />} />
                                        <Route path="/personal-info" element={<About />} />
                                        <Route path="/contact" element={<Contact />} />
                                        <Route path="/contact-manager" element={<ContactManager />} />
                                        <Route path="/admin" element={<AdminDashboard />} />
                                        <Route path="/faculty" element={<FacultyDashboard />} />
                                        <Route path="/student" element={<StudentDashboard />} />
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
