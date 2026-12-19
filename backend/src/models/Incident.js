const mongoose = require('mongoose');

const IncidentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    resource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource', required: true },
    severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'] },
    status: { type: String, enum: ['Open', 'Investigating', 'Resolved'], default: 'Open' },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Incident', IncidentSchema);
