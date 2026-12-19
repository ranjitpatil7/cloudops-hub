const Incident = require('../models/Incident');
const Resource = require('../models/Resource');

// @desc    Get all incidents with optional filters
// @route   GET /api/incidents
// @access  Public
const getIncidents = async (req, res, next) => {
  try {
    const { severity, status } = req.query;
    const filter = {};

    if (severity) filter.severity = severity;
    if (status) filter.status = status;

    const incidents = await Incident.find(filter).populate('resource');
    res.json(incidents);
  } catch (err) {
    next(err);
  }
};

// @desc    Get single incident by ID
// @route   GET /api/incidents/:id
// @access  Public
const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id).populate('resource');

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json(incident);
  } catch (err) {
    next(err);
  }
};

// @desc    Create a new incident
// @route   POST /api/incidents
// @access  Public
const createIncident = async (req, res, next) => {
  try {
    const { title, resource, severity, status, notes } = req.body;

    if (!title || !resource) {
      return res.status(400).json({ message: 'Please provide all required fields: title, resource' });
    }

    const resourceExists = await Resource.findById(resource);
    if (!resourceExists) {
      return res.status(400).json({ message: 'Resource not found' });
    }

    const incident = await Incident.create({
      title,
      resource,
      severity,
      status: status || 'Open',
      notes,
    });

    const createdIncident = await Incident.findById(incident._id).populate('resource');
    res.status(201).json(createdIncident);
  } catch (err) {
    next(err);
  }
};

// @desc    Update an incident
// @route   PUT /api/incidents/:id
// @access  Public
const updateIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    const { title, resource, severity, status, notes } = req.body;

    if (title) incident.title = title;
    if (resource) {
      const resourceExists = await Resource.findById(resource);
      if (!resourceExists) {
        return res.status(400).json({ message: 'Resource not found' });
      }
      incident.resource = resource;
    }
    if (severity) incident.severity = severity;
    if (status) incident.status = status;
    if (notes !== undefined) incident.notes = notes;

    const updatedIncident = await incident.save();
    const populatedIncident = await Incident.findById(updatedIncident._id).populate('resource');
    res.json(populatedIncident);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete an incident
// @route   DELETE /api/incidents/:id
// @access  Public
const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json({ message: 'Incident removed' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getIncidents,
  getIncidentById,
  createIncident,
  updateIncident,
  deleteIncident,
};