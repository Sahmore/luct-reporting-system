// src/components/RegistrationForm/RegistrationForm.js
import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './RegistrationForm.css';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    faculty: 'Faculty of Information Communication Technology'
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: 'danger', text: 'Passwords do not match!' });
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setMessage({ type: 'danger', text: 'Password must be at least 6 characters long!' });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          faculty: formData.faculty
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ 
          type: 'success', 
          text: 'Registration successful! You can now login.' 
        });
        setFormData({
          username: '',
          email: '',
          password: '',
          confirmPassword: '',
          role: 'student',
          faculty: 'Faculty of Information Communication Technology'
        });
      } else {
        setMessage({ 
          type: 'danger', 
          text: data.message || 'Registration failed. Please try again.' 
        });
      }
    } catch (error) {
      setMessage({ 
        type: 'danger', 
        text: 'Network error. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { value: 'student', label: 'Student', description: 'Access to course materials and progress tracking' },
    { value: 'lecturer', label: 'Lecturer', description: 'Create and manage lecture reports' },
    { value: 'principal_lecturer', label: 'Principal Lecturer', description: 'Review reports and monitor faculty' },
    { value: 'program_leader', label: 'Program Leader', description: 'Manage courses and curriculum' }
  ];

  const faculties = [
    'Faculty of Information Communication Technology',
    'Faculty of Business',
    'Faculty of Engineering',
    'Faculty of Science'
  ];

  return (
    <Container className="registration-container">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="registration-card">
            <Card.Header className="text-center">
              <h3>Create Account</h3>
              <p className="text-muted">Join LUCT Reporting System</p>
            </Card.Header>
            <Card.Body>
              {message.text && (
                <Alert variant={message.type}>{message.text}</Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Username *</Form.Label>
                      <Form.Control
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        placeholder="Enter your username"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Password *</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        placeholder="Enter password"
                        minLength="6"
                      />
                      <Form.Text className="text-muted">
                        Minimum 6 characters
                      </Form.Text>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Confirm Password *</Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                        placeholder="Confirm password"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Select Role *</Form.Label>
                  <div className="role-selection">
                    {roles.map(role => (
                      <div key={role.value} className="role-option">
                        <Form.Check
                          type="radio"
                          name="role"
                          id={`role-${role.value}`}
                          value={role.value}
                          checked={formData.role === role.value}
                          onChange={handleChange}
                          label={
                            <div>
                              <strong>{role.label}</strong>
                              <small className="d-block text-muted">
                                {role.description}
                              </small>
                            </div>
                          }
                        />
                      </div>
                    ))}
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Faculty *</Form.Label>
                  <Form.Select
                    name="faculty"
                    value={formData.faculty}
                    onChange={handleChange}
                    required
                  >
                    {faculties.map(faculty => (
                      <option key={faculty} value={faculty}>
                        {faculty}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div className="d-grid">
                  <Button 
                    variant="primary" 
                    type="submit" 
                    size="lg"
                    disabled={loading}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </div>

                <div className="text-center mt-3">
                  <p className="mb-0">
                    Already have an account? <Link to="/login">Sign In</Link>
                  </p>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default RegistrationForm;