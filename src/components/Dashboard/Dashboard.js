import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { Pie, Bar, Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import StatsCard from '../StatsCard/StatsCard';
import RecentActivity from '../RecentActivity/RecentActivity';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({
    totalClasses: 0,
    totalReports: 0,
    totalCourses: 0,
    pendingReviews: 0,
    attendanceRate: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch real data from your API
      const classesResponse = await fetch('http://localhost:5000/api/classes', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const classesData = classesResponse.ok ? await classesResponse.json() : [];

      const coursesResponse = await fetch('http://localhost:5000/api/courses', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const coursesData = coursesResponse.ok ? await coursesResponse.json() : [];

      // Calculate attendance rate from classes data (you can modify this based on your actual data)
      const totalStudents = classesData.reduce((sum, classItem) => sum + classItem.total_registered_students, 0);
      const averageAttendance = classesData.length > 0 ? Math.round(totalStudents / classesData.length) : 0;

      setStats({
        totalClasses: classesData.length,
        totalCourses: coursesData.length,
        totalReports: 0, // Add your reports endpoint here
        pendingReviews: 0, // Add your pending reviews endpoint here
        attendanceRate: averageAttendance
      });
      setLoading(false);
    } catch (error) {
      setError('Error loading dashboard data');
      setLoading(false);
    }
  };

  // Chart data configurations - using real data where possible
  const reportStatusData = {
    labels: ['Completed', 'Pending', 'Draft'],
    datasets: [
      {
        data: [stats.totalReports - stats.pendingReviews, stats.pendingReviews, 2], // Using real stats
        backgroundColor: ['#28a745', '#ffc107', '#6c757d'],
        hoverBackgroundColor: ['#218838', '#e0a800', '#545b62'],
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };

  const monthlyReportData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Reports Submitted',
        data: [12, 19, 8, 15, 12, 17],
        backgroundColor: 'rgba(54, 162, 235, 0.8)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const courseDistributionData = {
    labels: ['Database Systems', 'Web Development', 'Networking', 'Programming'],
    datasets: [
      {
        data: [30, 25, 20, 25],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0'],
        hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0'],
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };

  const performanceTrendData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
    datasets: [
      {
        label: 'Performance Score',
        data: [65, 75, 70, 80, 85],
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
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
    },
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  const getRoleBasedStats = () => {
    const baseStats = [
      { 
        title: "Total Classes", 
        value: stats.totalClasses, 
        icon: "👥", 
        color: "primary", 
        description: "Active classes",
        trend: "+12%",
        trendUp: true
      },
      { 
        title: "Total Courses", 
        value: stats.totalCourses, 
        icon: "📚", 
        color: "success", 
        description: "Available courses",
        trend: "+8%",
        trendUp: true
      },
      { 
        title: "Total Reports", 
        value: stats.totalReports, 
        icon: "📊", 
        color: "info", 
        description: "All reports",
        trend: "+5%",
        trendUp: true
      },
      { 
        title: "Attendance Rate", 
        value: `${stats.attendanceRate}%`, 
        icon: "👥", 
        color: "warning", 
        description: "Overall attendance",
        trend: "+3%",
        trendUp: true
      }
    ];

    return baseStats;
  };

  if (loading) {
    return (
      <Container fluid className="dashboard-container">
        <div className="text-center py-5">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-2">Loading dashboard...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container fluid className="dashboard-container">
      {/* Welcome Section */}
      <Row className="mb-4">
        <Col>
          <Card className="welcome-card bg-primary text-white">
            <Card.Body className="p-4">
              <Row className="align-items-center">
                <Col md={8}>
                  <h1 className="welcome-title">Welcome back, {user?.username}! 👋</h1>
                  <p className="welcome-subtitle">
                    {user?.role === 'student' 
                      ? 'Track your academic progress and stay updated with your reports' 
                      : 'Manage your classes, track reports, and monitor student progress'
                    }
                  </p>
                  <div className="welcome-stats">
                    <span className="stat-item">
                      <strong>{stats.totalClasses}</strong> Total Classes
                    </span>
                    <span className="stat-item">
                      <strong>{stats.attendanceRate}%</strong> Attendance
                    </span>
                    <span className="stat-item">
                      <strong>{stats.totalCourses}</strong> Courses
                    </span>
                  </div>
                </Col>
                <Col md={4} className="text-end">
                  <div className="welcome-actions">
                    {user?.role === 'lecturer' && (
                      <Button variant="light" size="lg" href="/reports/new" className="me-2">
                        📝 Create New Report
                      </Button>
                    )}
                    {user?.role === 'program_leader' && (
                      <Button variant="light" size="lg" href="/classes/create" className="me-2">
                        ➕ Create Class
                      </Button>
                    )}
                    <Button variant="outline-light" size="lg" href="/reports" className="mt-2">
                      📋 View All Reports
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mb-4">
          {error}
        </Alert>
      )}

      {/* Stats Cards */}
      <Row className="mb-4">
        {getRoleBasedStats().map((stat, index) => (
          <Col xl={3} lg={6} className="mb-3" key={index}>
            <StatsCard 
              title={stat.title} 
              value={stat.value} 
              icon={stat.icon}
              trend={stat.trend}
              trendUp={stat.trendUp}
              description={stat.description}
            />
          </Col>
        ))}
      </Row>

      {/* Charts Section */}
      <Row className="mb-4">
        <Col xl={6} lg={12} className="mb-4">
          <Card className="chart-card h-100">
            <Card.Header className="chart-header">
              <h5 className="chart-title">Report Status Distribution</h5>
              <Button variant="outline-primary" size="sm">View Details</Button>
            </Card.Header>
            <Card.Body>
              <div className="chart-container">
                <Pie data={reportStatusData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={6} lg={12} className="mb-4">
          <Card className="chart-card h-100">
            <Card.Header className="chart-header">
              <h5 className="chart-title">Monthly Reports Trend</h5>
              <Button variant="outline-primary" size="sm">View Analytics</Button>
            </Card.Header>
            <Card.Body>
              <div className="chart-container">
                <Bar data={monthlyReportData} options={barChartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Additional Charts */}
      <Row className="mb-4">
        <Col xl={6} lg={12} className="mb-4">
          <Card className="chart-card h-100">
            <Card.Header className="chart-header">
              <h5 className="chart-title">Course Distribution</h5>
              <Button variant="outline-primary" size="sm">View Courses</Button>
            </Card.Header>
            <Card.Body>
              <div className="chart-container">
                <Doughnut data={courseDistributionData} options={chartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xl={6} lg={12} className="mb-4">
          <Card className="chart-card h-100">
            <Card.Header className="chart-header">
              <h5 className="chart-title">Performance Trend</h5>
              <Button variant="outline-primary" size="sm">View Report</Button>
            </Card.Header>
            <Card.Body>
              <div className="chart-container">
                <Line data={performanceTrendData} options={lineChartOptions} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Activity and Quick Stats */}
      <Row>
        <Col lg={8} className="mb-4">
          <RecentActivity user={user} />
        </Col>
        <Col lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Header>
              <h5 className="card-title mb-0">Quick Statistics</h5>
            </Card.Header>
            <Card.Body>
              <div className="quick-stats">
                <div className="stat-item">
                  <div className="stat-icon">🎯</div>
                  <div className="stat-content">
                    <div className="stat-value">92%</div>
                    <div className="stat-label">Completion Rate</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">⭐</div>
                  <div className="stat-content">
                    <div className="stat-value">4.2</div>
                    <div className="stat-label">Average Rating</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">🚀</div>
                  <div className="stat-content">
                    <div className="stat-value">{stats.totalClasses}</div>
                    <div className="stat-label">Active Classes</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">💡</div>
                  <div className="stat-content">
                    <div className="stat-value">88%</div>
                    <div className="stat-label">Satisfaction Score</div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row>
        <Col lg={12}>
          <Card>
            <Card.Header>
              <h5 className="card-title mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={3} className="mb-3">
                  <Button variant="outline-primary" className="w-100 py-3" href="/classes">
                    <div className="d-flex align-items-center justify-content-center">
                      <span className="fs-4 me-2">👥</span>
                      <div className="text-start">
                        <div className="fw-bold">Classes</div>
                        <small className="text-muted">View all classes</small>
                      </div>
                    </div>
                  </Button>
                </Col>
                <Col md={3} className="mb-3">
                  <Button variant="outline-success" className="w-100 py-3" href="/courses">
                    <div className="d-flex align-items-center justify-content-center">
                      <span className="fs-4 me-2">📚</span>
                      <div className="text-start">
                        <div className="fw-bold">Courses</div>
                        <small className="text-muted">View courses</small>
                      </div>
                    </div>
                  </Button>
                </Col>
                <Col md={3} className="mb-3">
                  <Button variant="outline-info" className="w-100 py-3" href="/reports">
                    <div className="d-flex align-items-center justify-content-center">
                      <span className="fs-4 me-2">📊</span>
                      <div className="text-start">
                        <div className="fw-bold">Reports</div>
                        <small className="text-muted">View reports</small>
                      </div>
                    </div>
                  </Button>
                </Col>
                <Col md={3} className="mb-3">
                  <Button variant="outline-warning" className="w-100 py-3" href="/profile">
                    <div className="d-flex align-items-center justify-content-center">
                      <span className="fs-4 me-2">👤</span>
                      <div className="text-start">
                        <div className="fw-bold">Profile</div>
                        <small className="text-muted">Update profile</small>
                      </div>
                    </div>
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;