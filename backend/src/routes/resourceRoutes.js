const express = require('express');
const router = express.Router();
const {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
} = require('../controllers/resourceController');

// @route   GET /api/resources
// @desc    Get all resources with optional filters
// @access  Public
router.get('/', getResources);

// @route   GET /api/resources/:id
// @desc    Get single resource by ID
// @access  Public
router.get('/:id', getResourceById);

// @route   POST /api/resources
// @desc    Create a new resource
// @access  Public
router.post('/', createResource);

// @route   PUT /api/resources/:id
// @desc    Update a resource
// @access  Public
router.put('/:id', updateResource);

// @route   DELETE /api/resources/:id
// @desc    Delete a resource
// @access  Public
router.delete('/:id', deleteResource);

module.exports = router;