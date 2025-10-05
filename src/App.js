// src/App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import LoginForm from './components/LoginForm/LoginForm';
import RegistrationForm from './components/RegistrationForm/RegistrationForm';
import Dashboard from './components/Dashboard/Dashboard';
import ClassList from './components/ClassList/ClassList';
import ClassForm from './components/ClassForm/ClassForm';
import ReportList from './components/ReportList/ReportList';
import ReportForm from './components/ReportForm/ReportForm';
import CourseList from './components/CourseList/CourseList';
import UserProfile from './components/UserProfile/UserProfile';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchUserProfile(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserProfile = async (token) => {
    try {
      const response = await fetch('http://localhost:5000/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        localStorage.removeItem('token');
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        {user ? (
          <>
            <Header user={user} onLogout={handleLogout} />
            <div className="d-flex">
              <Sidebar user={user} />
              <Container fluid className="main-content">
                <Routes>
                  <Route path="/" element={<Dashboard user={user} />} />
                  <Route path="/dashboard" element={<Dashboard user={user} />} />
                  <Route path="/classes" element={<ClassList user={user} />} />
                  <Route path="/classes/create" element={<ClassForm user={user} />} />
                  <Route path="/classes/:id" element={<div>Class Details - Coming Soon</div>} />
                  <Route path="/reports" element={<ReportList user={user} />} />
                  <Route path="/reports/new" element={<ReportForm user={user} />} />
                  <Route path="/reports/:id" element={<div>Report Details - Coming Soon</div>} />
                  <Route path="/courses" element={<CourseList user={user} />} />
                  <Route path="/profile" element={<UserProfile user={user} />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Container>
            </div>
          </>
        ) : (
          <Routes>
            <Route path="/login" element={<LoginForm setUser={setUser} />} />
            <Route path="/register" element={<RegistrationForm />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        )}
      </div>
    </Router>
  );
}

export default App;