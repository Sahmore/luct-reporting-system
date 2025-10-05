// src/components/ReportList/ReportList.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Alert, Spinner, Form } from 'react-bootstrap';

const ReportList = ({ user }) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchReports();
  }, [user]);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem('token');
      let url = 'http://localhost:5000/api/reports';
      
      // Different endpoints based on user role
      if (user.role === 'lecturer') {
        url = `http://localhost:5000/api/reports/lecturer/${user.id}`;
      } else if (user.role === 'principal_lecturer') {
        url = 'http://localhost:5000/api/reports/pending';
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setReports(data);
      } else {
        throw new Error('Failed to fetch reports');
      }
    } catch (error) {
      console.error('Error fetching reports:', error);
      setError('Unable to load reports. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      draft: { bg: 'secondary', text: 'Draft' },
      submitted: { bg: 'primary', text: 'Submitted' },
      reviewed: { bg: 'success', text: 'Reviewed' },
      approved: { bg: 'info', text: 'Approved' }
    };
    
    const config = statusConfig[status] || { bg: 'secondary', text: status };
    return <Badge bg={config.bg}>{config.text}</Badge>;
  };

  const getAttendanceBadge = (attendanceRate) => {
    if (attendanceRate >= 80) return <Badge bg="success">{attendanceRate}%</Badge>;
    if (attendanceRate >= 60) return <Badge bg="warning">{attendanceRate}%</Badge>;
    return <Badge bg="danger">{attendanceRate}%</Badge>;
  };

  const filteredReports = reports.filter(report => {
    if (filter === 'all') return true;
    return report.status === filter;
  });

  if (loading) {
    return (
      <Container fluid>
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading reports...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container fluid>
      <Row className="mb-4">
        <Col>
          <h2>Lecture Reports</h2>
          <p className="text-muted">
            {user.role === 'lecturer' ? 'View and manage your lecture reports' :
             user.role === 'principal_lecturer' ? 'Review and monitor lecture reports' :
             'View all lecture reports in the system'}
          </p>
        </Col>
        <Col className="text-end">
          {user.role === 'lecturer' && (
            <Button variant="primary" href="/reports/new">
              <i className="fas fa-plus me-2"></i>
              Create New Report
            </Button>
          )}
        </Col>
      </Row>

      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}

      {/* Filters */}
      <Row className="mb-3">
        <Col md={3}>
          <Form.Select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Reports</option>
            <option value="draft">Draft</option>
            <option value="submitted">Submitted</option>
            <option value="reviewed">Reviewed</option>
            <option value="approved">Approved</option>
          </Form.Select>
        </Col>
        <Col md={9} className="text-end">
          <small className="text-muted">
            Showing {filteredReports.length} of {reports.length} reports
          </small>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="card-title mb-0">
                Reports ({filteredReports.length})
              </h5>
            </Card.Header>
            <Card.Body className="p-0">
              {filteredReports.length > 0 ? (
                <Table responsive hover>
                  <thead className="bg-light">
                    <tr>
                      <th>Date</th>
                      <th>Course</th>
                      <th>Class</th>
                      <th>Lecturer</th>
                      <th>Topic</th>
                      <th>Attendance</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredReports.map(report => (
                      <tr key={report.id}>
                        <td>
                          <div>
                            <strong>{new Date(report.date_of_lecture).toLocaleDateString()}</strong>
                            <br />
                            <small className="text-muted">{report.week_of_reporting}</small>
                          </div>
                        </td>
                        <td>
                          <div>
                            <strong>{report.course_code}</strong>
                            <br />
                            <small className="text-muted">{report.course_name}</small>
                          </div>
                        </td>
                        <td>{report.class_name}</td>
                        <td>{report.lecturer_name}</td>
                        <td>
                          <small>
                            {report.topic_taught.length > 50 
                              ? `${report.topic_taught.substring(0, 50)}...`
                              : report.topic_taught
                            }
                          </small>
                        </td>
                        <td>
                          {getAttendanceBadge(report.attendance_rate)}
                          <br />
                          <small>
                            {report.actual_students_present}/{report.total_registered_students}
                          </small>
                        </td>
                        <td>{getStatusBadge(report.status)}</td>
                        <td>
                          <div className="btn-group">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              href={`/reports/${report.id}`}
                            >
                              View
                            </Button>
                            {(user.role === 'lecturer' && report.status === 'draft') && (
                              <Button
                                variant="outline-warning"
                                size="sm"
                                href={`/reports/${report.id}/edit`}
                              >
                                Edit
                              </Button>
                            )}
                            {(user.role === 'principal_lecturer' && report.status === 'submitted') && (
                              <Button
                                variant="outline-success"
                                size="sm"
                                href={`/reports/${report.id}/review`}
                              >
                                Review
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
                  <div className="text-muted mb-3">
                    <i className="fas fa-file-alt fa-3x"></i>
                  </div>
                  <h5>No reports found</h5>
                  <p className="text-muted">
                    {filter === 'all' 
                      ? 'There are no reports in the system yet.'
                      : `No reports with status "${filter}" found.`
                    }
                  </p>
                  {user.role === 'lecturer' && (
                    <Button variant="primary" href="/reports/new">
                      Create First Report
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

export default ReportList;