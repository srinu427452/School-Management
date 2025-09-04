const express = require('express');
const { body, validationResult } = require('express-validator');
const { executeQuery } = require('../config/database');
const upload = require('../middleware/upload');
const path = require('path');

const router = express.Router();

// Validation rules
const schoolValidation = [
  body('name').trim().isLength({ min: 2 }).withMessage('School name must be at least 2 characters'),
  body('address').trim().isLength({ min: 5 }).withMessage('Address must be at least 5 characters'),
  body('city').trim().isLength({ min: 2 }).withMessage('City must be at least 2 characters'),
  body('state').trim().isLength({ min: 2 }).withMessage('State must be at least 2 characters'),
  body('contact').matches(/^\d{10,15}$/).withMessage('Contact must be 10-15 digits'),
  body('email_id').isEmail().withMessage('Please enter a valid email address'),
];

// GET /api/schools - Fetch all schools
router.get('/', async (req, res) => {
  try {
    const query = 'SELECT id, name, address, city, state, contact, email_id, image FROM schools ORDER BY created_at DESC';
    const schools = await executeQuery(query);

    // Add full image URL
    const schoolsWithImageUrl = schools.map(school => ({
      ...school,
      imageUrl: school.image ? `${req.protocol}://${req.get('host')}/uploads/schoolImages/${school.image}` : null
    }));

    res.json({
      success: true,
      schools: schoolsWithImageUrl
    });
  } catch (error) {
    console.error('Fetch schools error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch schools' 
    });
  }
});

// POST /api/schools - Create new school
router.post('/', upload.single('image'), schoolValidation, async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, address, city, state, contact, email_id } = req.body;
    const imageName = req.file ? req.file.filename : null;

    const query = `
      INSERT INTO schools (name, address, city, state, contact, email_id, image)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await executeQuery(query, [name, address, city, state, contact, email_id, imageName]);

    res.status(201).json({
      success: true,
      message: 'School added successfully',
      schoolId: result.insertId
    });

  } catch (error) {
    console.error('Create school error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to create school' 
    });
  }
});

// GET /api/schools/:id - Get single school
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'SELECT * FROM schools WHERE id = ?';
    const schools = await executeQuery(query, [id]);

    if (schools.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'School not found'
      });
    }

    const school = schools[0];
    school.imageUrl = school.image ? `${req.protocol}://${req.get('host')}/uploads/schoolImages/${school.image}` : null;

    res.json({
      success: true,
      school
    });
  } catch (error) {
    console.error('Fetch school error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch school' 
    });
  }
});

module.exports = router;