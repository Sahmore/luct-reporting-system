// src/components/ClassList/ClassList.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ClassList = ({ user }) => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchClasses();
  }, [user]);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/classes', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setClasses(data);
      } else {
        throw new Error('Failed to fetch classes');
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
      setError('Unable to load classes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container fluid className="py-4">
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading classes...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container fluid className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>Class Management</h2>
          <p className="text-muted">View and manage all classes in the system</p>
        </Col>
        <Col className="text-end">
          {user.role === 'program_leader' && (
            <Button variant="primary" as={Link} to="/classes/create">
              ➕ Create New Class
            </Button>
          )}
        </Col>
      </Row>

      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="card-title mb-0">
                All Classes ({classes.length})
              </h5>
            </Card.Header>
            <Card.Body className="p-0">
              {classes.length > 0 ? (
                <Table responsive hover>
                  <thead className="bg-light">
                    <tr>
                      <th>Class Name</th>
                      <th>Course</th>
                      <th>Lecturer</th>
                      <th>Students</th>
                      <th>Schedule</th>
                      <th>Venue</th>
                      <th>Academic Year</th>
                      <th>Semester</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classes.map(classItem => (
                      <tr key={classItem.id}>
                        <td>
                          <strong>{classItem.class_name}</strong>
                        </td>
                        <td>
                          <div>
                            <strong>{classItem.course_code}</strong>
                            <br />
                            <small className="text-muted">{classItem.course_name}</small>
                          </div>
                        </td>
                        <td>
                          {classItem.lecturer_name ? (
                            <div>
                              <div>{classItem.lecturer_name}</div>
                              <small className="text-muted">{classItem.lecturer_email}</small>
                            </div>
                          ) : (
                            <span className="text-muted">Not assigned</span>
                          )}
                        </td>
                        <td>
                          <Badge bg="info">
                            {classItem.total_registered_students} students
                          </Badge>
                        </td>
                        <td>
                          <small>
                            <div>{classItem.schedule_days}</div>
                            <div>{classItem.scheduled_lecture_time}</div>
                          </small>
                        </td>
                        <td>{classItem.venue}</td>
                        <td>{classItem.academic_year}</td>
                        <td>
                          <Badge bg={classItem.semester === 1 ? 'primary' : 'success'}>
                            Semester {classItem.semester}
                          </Badge>
                        </td>
                        <td>
                          <Badge bg={classItem.is_active ? 'success' : 'secondary'}>
                            {classItem.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </td>
                        <td>
                          <div className="btn-group">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              as={Link}
                              to={`/classes/${classItem.id}`}
                            >
                              View
                            </Button>
                            {(user.role === 'program_leader' || user.role === 'lecturer') && (
                              <Button
                                variant="outline-success"
                                size="sm"
                                as={Link}
                                to={`/classes/${classItem.id}/reports`}
                              >
                                Reports
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-5">
                  <div className="text-muted mb-3" style={{ fontSize: '3rem' }}>
                    🏫
                  </div>
                  <h5>No classes found</h5>
                  <p className="text-muted">There are no classes in the system yet.</p>
                  {user.role === 'program_leader' && (
                    <Button variant="primary" as={Link} to="/classes/create">
                      Create First Class
                    </Button>
                  )}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ClassList;