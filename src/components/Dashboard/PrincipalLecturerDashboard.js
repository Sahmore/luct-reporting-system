// src/components/Dashboard/PrincipalLecturerDashboard.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

const PrincipalLecturerDashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalLecturers: 0,
    pendingReviews: 0,
    totalCourses: 0,
    averageAttendance: 0
  });
  const [recentReports, setRecentReports] = useState([]);
  const [lecturers, setLecturers] = useState([]);

  useEffect(() => {
    fetchPrincipalLecturerData();
  }, [user]);

  const fetchPrincipalLecturerData = async () => {
    try {
      // Fetch reports for review
      const reportsResponse = await fetch('/api/reports/pending-review');
      const reportsData = await reportsResponse.json();
      
      // Fetch lecturers under this PRL
      const lecturersResponse = await fetch('/api/principal-lecturers/lecturers');
      const lecturersData = await lecturersResponse.json();

      setRecentReports(reportsData.slice(0, 5));
      setLecturers(lecturersData);

      setStats({
        totalLecturers: lecturersData.length,
        pendingReviews: reportsData.length,
        totalCourses: 12, // Mock data
        averageAttendance: 82 // Mock data
      });
    } catch (error) {
      console.error('Error fetching PRL data:', error);
    }
  };

  const facultyPerformanceData = {
    labels: lecturers.map(lecturer => lecturer.username),
    datasets: [
      {
        label: 'Reports Submitted',
        data: lecturers.map(() => Math.floor(Math.random() * 20) + 5),
        backgroundColor: 'rgba(54, 162, 235, 0.8)',
      },
    ],
  };

  const attendanceDistributionData = {
    labels: ['80-100%', '60-79%', '40-59%', 'Below 40%'],
    datasets: [
      {
        data: [45, 30, 15, 10],
        backgroundColor: ['#28a745', '#ffc107', '#fd7e14', '#dc3545'],
      },
    ],
  };

  const monthlyTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Faculty Attendance',
        data: [78, 82, 75, 85, 88, 82],
        borderColor: '#6610f2',
        backgroundColor: 'rgba(102, 16, 242, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  return (
    <Container fluid className="dashboard-container">
      {/* Welcome Section */}
      <Row className="mb-4">
        <Col>
          <Card className="welcome-card bg-warning text-dark">
            <Card.Body className="p-4">
              <Row className="align-items-center">
                <Col md={8}>
                  <h1 className="welcome-title">Principal Lecturer Dashboard 👨‍💼</h1>
                  <p className="welcome-subtitle mb-0">
                    Monitor faculty performance, review reports, and track academic progress
                  </p>
                </Col>
                <Col md={4} className="text-end">
                  <div className="welcome-stats text-dark">
                    <div className="stat-item">
                      <strong>{stats.totalLecturers}</strong> Lecturers
                    </div>
                    <div className="stat-item">
                      <strong>{stats.pendingReviews}</strong> Pending Reviews
                    </div>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Stats Cards */}
      <Row className="mb-4">
        <Col xl={3} lg={6} className="mb-3">
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="card-title">Total Lecturers</h6>
                  <h2 className="text-primary">{stats.totalLecturers}</h2>
                  <small className="text-muted">Under supervision</small>
                </div>
                <div className="icon-circle bg-primary">
                  👨‍🏫
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={3} lg={6} className="mb-3">
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="card-title">Pending Reviews</h6>
                  <h2 className="text-warning">{stats.pendingReviews}</h2>
                  <small className="text-muted">Reports to review</small>
                </div>
                <div className="icon-circle bg-warning">
                  📋
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={3} lg={6} className="mb-3">
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="card-title">Total Courses</h6>
                  <h2 className="text-success">{stats.totalCourses}</h2>
                  <small className="text-muted">In faculty</small>
                </div>
                <div className="icon-circle bg-success">
                  📚
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={3} lg={6} className="mb-3">
          <Card className="stats-card">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <h6 className="card-title">Avg Attendance</h6>
                  <h2 className="text-info">{stats.averageAttendance}%</h2>
                  <small className="text-muted">Faculty average</small>
                </div>
                <div className="icon-circle bg-info">
                  👥
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Charts Section */}
      <Row className="mb-4">
        <Col lg={6} className="mb-4">
          <Card className="chart-card">
            <Card.Header>
              <h5 className="card-title mb-0">Lecturer Performance</h5>
            </Card.Header>
            <Card.Body>
              <div className="chart-container" style={{ height: '300px' }}>
                <Bar data={facultyPerformanceData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={6} className="mb-4">
          <Card className="chart-card">
            <Card.Header>
              <h5 className="card-title mb-0">Attendance Distribution</h5>
            </Card.Header>
            <Card.Body>
              <div className="chart-container" style={{ height: '300px' }}>
                <Doughnut data={attendanceDistributionData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Reports & Lecturer List */}
      <Row>
        <Col lg={8} className="mb-4">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-0">Reports Pending Review</h5>
              <Button variant="primary" size="sm" href="/reports/review">
                Review All
              </Button>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Lecturer</th>
                    <th>Course</th>
                    <th>Class</th>
                    <th>Attendance</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map(report => (
                    <tr key={report.id}>
                      <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                      <td>{report.lecturer_name}</td>
                      <td>{report.course_code}</td>
                      <td>{report.class_name}</td>
                      <td>
                        <Badge bg={
                          report.attendance_rate >= 80 ? 'success' : 
                          report.attendance_rate >= 60 ? 'warning' : 'danger'
                        }>
                          {report.attendance_rate}%
                        </Badge>
                      </td>
                      <td>
                        <Button variant="outline-primary" size="sm">
                          Review
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4} className="mb-4">
          <Card>
            <Card.Header>
              <h5 className="card-title mb-0">Faculty Lecturers</h5>
            </Card.Header>
            <Card.Body>
              <div className="lecturers-list">
                {lecturers.map(lecturer => (
                  <div key={lecturer.id} className="lecturer-item border-bottom py-2">
                    <h6 className="mb-1">{lecturer.username}</h6>
                    <p className="mb-1 text-muted">{lecturer.email}</p>
                    <div className="d-flex justify-content-between">
                      <small>
                        <strong>Reports:</strong> {lecturer.report_count || 0}
                      </small>
                      <Badge bg="info">
                        Avg: {lecturer.avg_attendance || 0}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PrincipalLecturerDashboard;