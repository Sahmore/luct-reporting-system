// backend/routes/classes.js
const express = require('express');
const router = express.Router();
const db = require('../config/database');
const auth = require('../middleware/auth');

// GET /api/classes
router.get('/', auth, async (req, res) => {
  try {
    const query = `
      SELECT * FROM class_details 
      ORDER BY class_name
    `;
    const result = await db.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching classes:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


// GET /api/reports
router.get('/', auth, async (req, res) => {
  try {
    const query = `
      SELECT * FROM lecturer_reports 
      ORDER BY date_of_lecture DESC
    `;
    const result = await db.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/reports/lecturer/:lecturerId
router.get('/lecturer/:lecturerId', auth, async (req, res) => {
  try {
    const query = `
      SELECT * FROM lecturer_reports 
      WHERE created_by = $1 
      ORDER BY date_of_lecture DESC
    `;
    const result = await db.query(query, [req.params.lecturerId]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching lecturer reports:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/reports/pending
router.get('/pending', auth, async (req, res) => {
  try {
    const query = `
      SELECT * FROM lecturer_reports 
      WHERE status = 'submitted'
      ORDER BY date_of_lecture DESC
    `;
    const result = await db.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching pending reports:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;



// GET /api/courses
router.get('/', auth, async (req, res) => {
  try {
    const query = `
      SELECT * FROM courses 
      ORDER BY name
    `;
    const result = await db.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;