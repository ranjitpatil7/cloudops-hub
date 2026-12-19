const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    provider: { type: String, enum: ['AWS', 'GCP', 'Azure', 'Other'] },
    environment: { type: String, enum: ['Dev', 'Staging', 'Prod'] },
    monthlyCost: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ['Running', 'Idle', 'Stopped'], default: 'Running' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resource', ResourceSchema);
