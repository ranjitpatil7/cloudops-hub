const Resource = require('../models/Resource');

// @desc    Get all resources with optional filters
// @route   GET /api/resources
// @access  Public
const getResources = async (req, res, next) => {
  try {
    const { provider, environment, status } = req.query;
    const filter = {};

    if (provider) filter.provider = provider;
    if (environment) filter.environment = environment;
    if (status) filter.status = status;

    const resources = await Resource.find(filter);
    res.json(resources);
  } catch (err) {
    next(err);
  }
};

// @desc    Get single resource by ID
// @route   GET /api/resources/:id
// @access  Public
const getResourceById = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    res.json(resource);
  } catch (err) {
    next(err);
  }
};

// @desc    Create a new resource
// @route   POST /api/resources
// @access  Public
const createResource = async (req, res, next) => {
  try {
    const { name, provider, environment, monthlyCost, status } = req.body;

    if (!name || !provider || monthlyCost === undefined || monthlyCost === null) {
      return res.status(400).json({ message: 'Please provide all required fields: name, provider, monthlyCost' });
    }

    if (!['AWS', 'GCP', 'Azure', 'Other'].includes(provider)) {
      return res.status(400).json({ message: 'Provider must be one of: AWS, GCP, Azure, Other' });
    }

    if (!['Dev', 'Staging', 'Prod'].includes(environment)) {
      return res.status(400).json({ message: 'Environment must be one of: Dev, Staging, Prod' });
    }

    if (monthlyCost < 0) {
      return res.status(400).json({ message: 'Monthly cost must be a positive number' });
    }

    const resource = await Resource.create({
      name,
      provider,
      environment,
      monthlyCost,
      status: status || 'Running',
    });

    res.status(201).json(resource);
  } catch (err) {
    next(err);
  }
};

// @desc    Update a resource
// @route   PUT /api/resources/:id
// @access  Public
const updateResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    const { name, provider, environment, monthlyCost, status } = req.body;

    if (name) resource.name = name;
    if (provider) {
      if (!['AWS', 'GCP', 'Azure', 'Other'].includes(provider)) {
        return res.status(400).json({ message: 'Provider must be one of: AWS, GCP, Azure, Other' });
      }
      resource.provider = provider;
    }
    if (environment) {
      if (!['Dev', 'Staging', 'Prod'].includes(environment)) {
        return res.status(400).json({ message: 'Environment must be one of: Dev, Staging, Prod' });
      }
      resource.environment = environment;
    }
    if (monthlyCost !== undefined) {
      if (monthlyCost < 0) {
        return res.status(400).json({ message: 'Monthly cost must be a positive number' });
      }
      resource.monthlyCost = monthlyCost;
    }
    if (status) resource.status = status;

    const updatedResource = await resource.save();
    res.json(updatedResource);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
// @access  Public
const deleteResource = async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    res.json({ message: 'Resource removed' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
};