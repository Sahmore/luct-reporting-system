// src/components/Dashboard/LecturerDashboard.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge } from 'react-bootstrap';
import { Pie, Bar, Line } from 'react-chartjs-2';

const LecturerDashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalReports: 0,
    pendingReports: 0,
    submittedReports: 0,
    averageAttendance: 0
  });
  const [recentReports, setRecentReports] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchLecturerData();
  }, [user]);

  const fetchLecturerData = async () => {
    try {
      // Fetch lecturer's reports
      const reportsResponse = await fetch(`/api/lecturers/${user.id}/reports`);
      const reportsData = await reportsResponse.json();
      
      // Fetch assigned courses
      const coursesResponse = await fetch(`/api/lecturers/${user.id}/courses`);
      const coursesData = await coursesResponse.json();
      setCourses(coursesData);

      setRecentReports(reportsData.slice(0, 5));

      const totalReports = reportsData.length;
      const pendingReports = reportsData.filter(r => r.status === 'draft').length;
      const submittedReports = reportsData.filter(r => r.status === 'submitted').length;
      const averageAttendance = reportsData.length > 0 ? 
        reportsData.reduce((acc, report) => acc + report.attendance_rate, 0) / reportsData.length : 0;

      setStats({
        totalReports,
        pendingReports,
        submittedReports,
        averageAttendance: Math.round(averageAttendance)
      });
    } catch (error) {
      console.error('Error fetching lecturer data:', error);
    }
  };

  const reportStatusData = {
    labels: ['Submitted', 'Draft', 'Reviewed'],
    datasets: [
      {
        data: [stats.submittedReports, stats.pendingReports, stats.totalReports - stats.submittedReports - stats.pendingReports],
        backgroundColor: ['#28a745', '#ffc107', '#17a2b8'],
        hoverBackgroundColor: ['#218838', '#e0a800', '#138496'],
      },
    ],
  };

  const monthlyReportData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Reports Submitted',
        data: [8, 12, 6, 14, 10, 16],
        backgroundColor: 'rgba(54, 162, 235, 0.8)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const attendanceTrendData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Average Attendance Rate',
        data: [78, 82, 75, 88],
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
          <Card className="welcome-card bg-info text-white">
            <Card.Body className="p-4">
              <Row className="align-items-center">
                <Col md={8}>
                  <h1 className="welcome-title">Welcome, Lecturer {user.username}! 👨‍🏫</h1>
                  <p className="welcome-subtitle mb-0">
                    Manage your class reports, track attendance, and monitor student progress
                  </p>
                </Col>
                <Col md={4} className="text-end">
                  <div className="welcome-actions">
                    <Button variant="light" size="lg" href="/reports/new" className="me-2">
                      📝 Create Report
                    </Button>
                    <Button variant="outline-light" size="lg" href="/reports">
                      📋 View Reports
                    </Button>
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
                  <h6 className="card-title">Total Reports</h6>
                  <h2 className="text-primary">{stats.totalReports}</h2>
                  <small className="text-muted">All time reports</small>
                </div>
                <div className="icon-circle bg-primary">
                  📊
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
                  <h6 className="card-title">Pending Reports</h6>
                  <h2 className="text-warning">{stats.pendingReports}</h2>
                  <small className="text-muted">Draft reports</small>
                </div>
                <div className="icon-circle bg-warning">
                  ⏳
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
                  <h6 className="card-title">Submitted Reports</h6>
                  <h2 className="text-success">{stats.submittedReports}</h2>
                  <small className="text-muted">Completed reports</small>
                </div>
                <div className="icon-circle bg-success">
                  ✅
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
                  <small className="text-muted">Overall average</small>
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
        <Col lg={4} className="mb-4">
          <Card className="chart-card">
            <Card.Header>
              <h5 className="card-title mb-0">Report Status</h5>
            </Card.Header>
            <Card.Body>
              <div className="chart-container" style={{ height: '250px' }}>
                <Pie data={reportStatusData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4} className="mb-4">
          <Card className="chart-card">
            <Card.Header>
              <h5 className="card-title mb-0">Monthly Reports</h5>
            </Card.Header>
            <Card.Body>
              <div className="chart-container" style={{ height: '250px' }}>
                <Bar data={monthlyReportData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4} className="mb-4">
          <Card className="chart-card">
            <Card.Header>
              <h5 className="card-title mb-0">Attendance Trend</h5>
            </Card.Header>
            <Card.Body>
              <div className="chart-container" style={{ height: '250px' }}>
                <Line data={attendanceTrendData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Reports & Assigned Courses */}
      <Row>
        <Col lg={8} className="mb-4">
          <Card>
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-0">Recent Reports</h5>
              <Button variant="primary" size="sm" href="/reports">
                View All
              </Button>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Course</th>
                    <th>Class</th>
                    <th>Attendance</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map(report => (
                    <tr key={report.id}>
                      <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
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
                        <Badge bg={
                          report.status === 'submitted' ? 'success' : 
                          report.status === 'draft' ? 'warning' : 'info'
                        }>
                          {report.status}
                        </Badge>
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
              <h5 className="card-title mb-0">Assigned Courses</h5>
            </Card.Header>
            <Card.Body>
              <div className="courses-list">
                {courses.map(course => (
                  <div key={course.id} className="course-item border-bottom py-2">
                    <h6 className="mb-1">{course.code}</h6>
                    <p className="mb-1 text-muted">{course.name}</p>
                    <small>
                      <strong>Faculty:</strong> {course.faculty_name}
                    </small>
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

export default LecturerDashboard;