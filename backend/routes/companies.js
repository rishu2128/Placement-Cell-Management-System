const express = require('express');
const { protect, admin } = require('../middleware/auth');
const Company = require('../models/Company');
const Application = require('../models/Application');

const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const companies = await Company.find({});
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (company) {
      res.json(company);
    } else {
      res.status(404).json({ message: 'Company not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', protect, admin, async (req, res) => {
  try {
    const { name, description, package, eligibilityCriteria, lastDate } = req.body;

    const company = new Company({
      name,
      description,
      package,
      eligibilityCriteria,
      lastDate,
      createdBy: req.user._id,
    });

    const createdCompany = await company.save();
    res.status(201).json(createdCompany);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, admin, async (req, res) => {
  try {
    const { name, description, package, eligibilityCriteria, lastDate } = req.body;

    const company = await Company.findById(req.params.id);

    if (company) {
      company.name = name || company.name;
      company.description = description || company.description;
      company.package = package || company.package;
      company.eligibilityCriteria = eligibilityCriteria || company.eligibilityCriteria;
      company.lastDate = lastDate || company.lastDate;

      const updatedCompany = await company.save();
      res.json(updatedCompany);
    } else {
      res.status(404).json({ message: 'Company not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (company) {
      await Application.deleteMany({ company: req.params.id });
      await Company.deleteOne({ _id: req.params.id });
      res.json({ message: 'Company removed' });
    } else {
      res.status(404).json({ message: 'Company not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
