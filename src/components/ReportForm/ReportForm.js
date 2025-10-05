// src/components/ReportForm/ReportForm.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import './ReportForm.css';

const ReportForm = ({ user }) => {
  const [formData, setFormData] = useState({
    faculty_name: 'Faculty of Information Communication Technology',
    class_name: '',
    week_of_reporting: '',
    date_of_lecture: '',
    course_name: '',
    course_code: '',
    lecturer_name: user?.username || '',
    actual_students_present: '',
    total_registered_students: '',
    venue: '',
    scheduled_lecture_time: '',
    topic_taught: '',
    learning_outcomes: '',
    lecturer_recommendations: ''
  });

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Fetch available courses on component mount
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/courses', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Auto-fill course name when course code is selected
    if (name === 'course_code') {
      const selectedCourse = courses.find(course => course.code === value);
      if (selectedCourse) {
        setFormData(prev => ({
          ...prev,
          course_name: selectedCourse.name,
          faculty_name: selectedCourse.faculty_name || 'Faculty of Information Communication Technology'
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Calculate attendance rate
    const attendanceRate = formData.actual_students_present && formData.total_registered_students
      ? (formData.actual_students_present / formData.total_registered_students * 100).toFixed(1)
      : 0;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          attendance_rate: attendanceRate
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('success:Report submitted successfully!');
        // Reset form
        setFormData({
          faculty_name: 'Faculty of Information Communication Technology',
          class_name: '',
          week_of_reporting: '',
          date_of_lecture: '',
          course_name: '',
          course_code: '',
          lecturer_name: user?.username || '',
          actual_students_present: '',
          total_registered_students: '',
          venue: '',
          scheduled_lecture_time: '',
          topic_taught: '',
          learning_outcomes: '',
          lecturer_recommendations: ''
        });
      } else {
        setMessage(`error:${data.message || 'Error submitting report'}`);
      }
    } catch (error) {
      setMessage('error:Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getCurrentWeek = () => {
    const today = new Date();
    const firstDayOfYear = new Date(today.getFullYear(), 0, 1);
    const pastDaysOfYear = (today - firstDayOfYear) / 86400000;
    return `Week ${Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7)}`;
  };

  // Auto-fill current week
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      week_of_reporting: getCurrentWeek()
    }));
  }, []);

  const [messageType, messageText] = message.split(':');

  return (
    <Container className="report-form-container">
      <Row className="justify-content-center">
        <Col lg={10}>
          <Card className="report-form-card">
            <Card.Header className="text-center">
              <h3>Lecturer Reporting Form</h3>
              <p className="text-muted mb-0">Submit your lecture report details</p>
            </Card.Header>
            <Card.Body>
              {message && (
                <Alert variant={messageType === 'success' ? 'success' : 'danger'}>
                  {messageText}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Faculty Name *</Form.Label>
                      <Form.Select 
                        name="faculty_name" 
                        value={formData.faculty_name} 
                        onChange={handleChange} 
                        required
                      >
                        <option value="Faculty of Information Communication Technology">
                          Faculty of Information Communication Technology
                        </option>
                        <option value="Faculty of Business">
                          Faculty of Business
                        </option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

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
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Week of Reporting *</Form.Label>
                      <Form.Control
                        type="text"
                        name="week_of_reporting"
                        value={formData.week_of_reporting}
                        onChange={handleChange}
                        required
                        placeholder="e.g., Week 1, Semester 1"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Date of Lecture *</Form.Label>
                      <Form.Control
                        type="date"
                        name="date_of_lecture"
                        value={formData.date_of_lecture}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Course Code *</Form.Label>
                      <Form.Select
                        name="course_code"
                        value={formData.course_code}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Course Code</option>
                        {courses.map(course => (
                          <option key={course.id} value={course.code}>
                            {course.code} - {course.name}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Course Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="course_name"
                        value={formData.course_name}
                        onChange={handleChange}
                        required
                        readOnly
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Lecturer's Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="lecturer_name"
                        value={formData.lecturer_name}
                        onChange={handleChange}
                        required
                        readOnly
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Venue *</Form.Label>
                      <Form.Control
                        type="text"
                        name="venue"
                        value={formData.venue}
                        onChange={handleChange}
                        required
                        placeholder="e.g., Room 101, Lab A, Online"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Actual Students Present *</Form.Label>
                      <Form.Control
                        type="number"
                        name="actual_students_present"
                        value={formData.actual_students_present}
                        onChange={handleChange}
                        required
                        min="0"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={4}>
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

                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Scheduled Lecture Time *</Form.Label>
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

                <Form.Group className="mb-3">
                  <Form.Label>Topic Taught *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="topic_taught"
                    value={formData.topic_taught}
                    onChange={handleChange}
                    required
                    placeholder="Describe the main topic covered in this lecture..."
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Learning Outcomes *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="learning_outcomes"
                    value={formData.learning_outcomes}
                    onChange={handleChange}
                    required
                    placeholder="What should students be able to do after this lecture?"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Lecturer's Recommendations</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="lecturer_recommendations"
                    value={formData.lecturer_recommendations}
                    onChange={handleChange}
                    placeholder="Any recommendations for improvement, student issues, or resource needs..."
                  />
                </Form.Group>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <Button 
                    variant="outline-secondary" 
                    type="button"
                    className="me-md-2"
                  >
                    Save as Draft
                  </Button>
                  <Button 
                    variant="primary" 
                    type="submit" 
                    disabled={loading}
                    size="lg"
                  >
                    {loading ? 'Submitting...' : 'Submit Report'}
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

export default ReportForm;