
const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// Validate required fields
const validateJob = (req, res, next) => {
  const { company, position, status, applicationDate } = req.body;

  if (!company || !company.trim()) {
    return res.status(400).json({
      message: 'Company name is required.'
    });
  }

  if (!position || !position.trim()) {
    return res.status(400).json({
      message: 'Job position is required.'
    });
  }

  const allowedStatuses = [
    'Applied',
    'Interview',
    'Selected',
    'Rejected'
  ];

  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: 'Please select a valid application status.'
    });
  }

  if (applicationDate && isNaN(Date.parse(applicationDate))) {
    return res.status(400).json({
      message: 'Please enter a valid application date.'
    });
  }

  next();
};

// GET: Get all job applications
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST: Add a new job application
router.post('/', validateJob, async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      company: req.body.company.trim(),
      position: req.body.position.trim()
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT: Update a job application
router.put('/:id', validateJob, async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        company: req.body.company.trim(),
        position: req.body.position.trim()
      },
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({
        message: 'Job not found.'
      });
    }

    res.status(200).json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: Delete a job application
router.delete('/:id', async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: 'Job not found.'
      });
    }

    res.status(200).json({
      message: 'Job deleted successfully.'
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
