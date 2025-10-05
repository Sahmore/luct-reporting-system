// src/components/ClassForm/ClassForm.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';

const ClassForm = ({ user }) => {
  const [formData, setFormData] = useState({
    class_name: '',
    course_id: '',
    lecturer_id: '',
    total_registered_students: '',
    venue: '',
    scheduled_lecture_time: '',
    schedule_days: '',
    academic_year: '2024-2025',
    semester: 1
  });
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchFormData();
  }, []);

  const fetchFormData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch courses
      const coursesResponse = await fetch('http://localhost:5000/api/courses', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (coursesResponse.ok) {
        setCourses(await coursesResponse.json());
      }

      // Fetch lecturers
      const lecturersResponse = await fetch('http://localhost:5000/api/users/lecturers', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (lecturersResponse.ok) {
        setLecturers(await lecturersResponse.json());
      }
    } catch (error) {
      console.error('Error fetching form data:', error);
    }
  };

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

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/classes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Class created successfully!' });
        setFormData({
          class_name: '',
          course_id: '',
          lecturer_id: '',
          total_registered_students: '',
          venue: '',
          scheduled_lecture_time: '',
          schedule_days: '',
          academic_year: '2024-2025',
          semester: 1
        });
      } else {
        setMessage({ type: 'danger', text: data.message || 'Error creating class' });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid>
      <Row className="justify-content-center">
        <Col lg={8}>
          <Card>
            <Card.Header>
              <h4 className="mb-0">Create New Class</h4>
            </Card.Header>
            <Card.Body>
              {message.text && (
                <Alert variant={message.type}>{message.text}</Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Class Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="class_name"
                        value={formData.class_name}
                        onChange={handleChange}
                        required
                        placeholder="e.g., DIT-2024-A, BSCBBIT-2024-B"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Course *</Form.Label>
                      <Form.Select
                        name="course_id"
                        value={formData.course_id}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Course</option>
                        {courses.map(course => (
                          <option key={course.id} value={course.id}>
                            {course.code} - {course.name}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Lecturer</Form.Label>
                      <Form.Select
                        name="lecturer_id"
                        value={formData.lecturer_id}
                        onChange={handleChange}
                      >
                        <option value="">Select Lecturer</option>
                        {lecturers.map(lecturer => (
                          <option key={lecturer.id} value={lecturer.id}>
                            {lecturer.username} - {lecturer.email}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Total Registered Students *</Form.Label>
                      <Form.Control
                        type="number"
                        name="total_registered_students"
                        value={formData.total_registered_students}
                        onChange={handleChange}
                        required
                        min="1"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Venue *</Form.Label>
                      <Form.Control
                        type="text"
                        name="venue"
                        value={formData.venue}
                        onChange={handleChange}
                        required
                        placeholder="e.g., Room 101, Lab A"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Scheduled Time *</Form.Label>
                      <Form.Control
                        type="time"
                        name="scheduled_lecture_time"
                        value={formData.scheduled_lecture_time}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Schedule Days *</Form.Label>
                      <Form.Control
                        type="text"
                        name="schedule_days"
                        value={formData.schedule_days}
                        onChange={handleChange}
                        required
                        placeholder="e.g., Monday, Wednesday, Friday"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Academic Year *</Form.Label>
                      <Form.Control
                        type="text"
                        name="academic_year"
                        value={formData.academic_year}
                        onChange={handleChange}
                        required
                        placeholder="e.g., 2024-2025"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={3}>
                    <Form.Group className="mb-3">
                      <Form.Label>Semester *</Form.Label>
                      <Form.Select
                        name="semester"
                        value={formData.semester}
                        onChange={handleChange}
                        required
                      >
                        <option value={1}>Semester 1</option>
                        <option value={2}>Semester 2</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button variant="secondary" href="/classes" className="me-md-2">
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit" disabled={loading}>
                    {loading ? 'Creating...' : 'Create Class'}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ClassForm;