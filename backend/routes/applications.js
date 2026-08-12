const express = require('express');
const { protect, admin } = require('../middleware/auth');
const Application = require('../models/Application');
const Company = require('../models/Company');

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { companyId } = req.body;

    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'Only students can apply' });
    }

    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    if (new Date(company.lastDate) < new Date()) {
      return res.status(400).json({ message: 'Last date for application has passed' });
    }

    const existingApplication = await Application.findOne({
      student: req.user._id,
      company: companyId,
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'Already applied to this company' });
    }

    const application = new Application({
      student: req.user._id,
      company: companyId,
    });

    const createdApplication = await application.save();
    res.status(201).json(createdApplication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/my', protect, async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user._id }).populate(
      'company',
      'name package'
    );
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/company/:companyId', protect, admin, async (req, res) => {
  try {
    const applications = await Application.find({
      company: req.params.companyId,
    }).populate('student', 'name email branch cgpa phone year');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', protect, admin, async (req, res) => {
  try {
    const applications = await Application.find({})
      .populate('student', 'name email')
      .populate('company', 'name');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, admin, async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id);

    if (application) {
      application.status = status;
      const updatedApplication = await application.save();
      res.json(updatedApplication);
    } else {
      res.status(404).json({ message: 'Application not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
