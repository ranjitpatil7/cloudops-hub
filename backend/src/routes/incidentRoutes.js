const express = require('express');
const router = express.Router();
const {
  getIncidents,
  getIncidentById,
  createIncident,
  updateIncident,
  deleteIncident,
} = require('../controllers/incidentController');

// @route   GET /api/incidents
// @desc    Get all incidents with optional filters: severity, status
// @access  Public
router.get('/', getIncidents);

// @route   GET /api/incidents/:id
// @desc    Get single incident by ID
// @access  Public
router.get('/:id', getIncidentById);

// @route   POST /api/incidents
// @desc    Create a new incident
// @access  Public
router.post('/', createIncident);

// @route   PUT /api/incidents/:id
// @desc    Update an incident
// @access  Public
router.put('/:id', updateIncident);

// @route   DELETE /api/incidents/:id
// @desc    Delete an incident
// @access  Public
router.delete('/:id', deleteIncident);

module.exports = router;