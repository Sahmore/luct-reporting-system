const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');
const lecturerRoutes = require('./routes/lecturers');
const facultyRoutes = require('./routes/faculty');
const reportRoutes = require('./routes/reports');
const courseRoutes = require('./routes/courses');

// Import middleware
const errorHandler = require('./middleware/errorMiddleware');

const app = express();

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Logging middleware
app.use(morgan('dev'));

// Body parsing middleware with better error handling
app.use(express.json({ 
  limit: '50mb',
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));

app.use(express.urlencoded({ 
  extended: true, 
  limit: '50mb' 
}));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'LUCT System API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0'
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/lecturers', lecturerRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/courses', courseRoutes);

// Serve React frontend build in production (non-API routes)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'build')));

  app.get('*', (req, res, next) => {
    // Keep API routes routing as-is
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(__dirname, '..', 'build', 'index.html'));
  });
}

// Test route
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'LUCT System Backend is working!',
    version: '1.0.0',
    features: [
      'Authentication System',
      'Student Management',
      'Lecturer Management',
      'Faculty Management',
      'Report Management',
      'Course Management'
    ]
  });
});

// API documentation route
app.get('/api/docs', (req, res) => {
  res.json({
    success: true,
    message: 'LUCT System API Documentation',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register new user',
        'POST /api/auth/login': 'User login',
        'GET /api/auth/me': 'Get current user'
      },
      reports: {
        'POST /api/reports': 'Create lecturer report',
        'GET /api/reports': 'Get all reports',
        'GET /api/reports/:id': 'Get report by ID'
      },
      students: {
        'GET /api/students': 'Get all students',
        'POST /api/students': 'Create student'
      },
      courses: {
        'GET /api/courses': 'Get all courses',
        'POST /api/courses': 'Create course'
      }
    }
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to LUCT System API',
    documentation: '/api/docs',
    health: '/api/health',
    version: '1.0.0'
  });
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    path: req.originalUrl,
    availableEndpoints: [
      '/api/auth',
      '/api/students',
      '/api/lecturers',
      '/api/faculty',
      '/api/reports',
      '/api/courses',
      '/api/health',
      '/api/docs'
    ]
  });
});

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`
🚀 LUCT System Server Started!
📍 Port: ${PORT}
📊 Environment: ${process.env.NODE_ENV || 'development'}
🔗 Local: http://localhost:${PORT}
🌐 Health: http://localhost:${PORT}/api/health

📋 Available Features:
   ✅ Authentication System
   ✅ Student Management
   ✅ Lecturer Management
   ✅ Faculty Management
   ✅ Report Management
   ✅ Course Management
   ✅ Security Middleware
   ✅ Error Handling
  `);
});

module.exports = server;