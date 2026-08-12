const express = require('express');
const { protect } = require('../middleware/auth');
const User = require('../models/User');
const Company = require('../models/Company');
const Application = require('../models/Application');

const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalCompanies = await Company.countDocuments();
    const totalApplications = await Application.countDocuments();

    const placedApplications = await Application.find({ status: 'accepted' });
    const placedStudentsSet = new Set();
    placedApplications.forEach((app) => {
      placedStudentsSet.add(app.student.toString());
    });
    
    const placedStudents = placedStudentsSet.size;
    const placementRate = totalStudents > 0 ? (placedStudents / totalStudents) * 100 : 0;

    res.json({
      totalStudents,
      totalCompanies,
      totalApplications,
      placedStudents,
      placementRate,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
