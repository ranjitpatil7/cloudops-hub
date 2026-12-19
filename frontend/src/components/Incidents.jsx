import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

const EMPTY_FORM = {
  title: '',
  resource: '',
  severity: 'Medium',
  status: 'Open',
  notes: '',
};

export default function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [resources, setResources] = useState([]);
  const [filters, setFilters] = useState({ severity: '', status: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [incData, resData] = await Promise.all([
        api.getIncidents(filters),
        api.getResources(),
      ]);
      setIncidents(incData);
      setResources(resData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAdd = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      resource: resources[0]?._id || '',
    });
    setModalOpen(true);
  };

  const openEdit = (incident) => {
    setEditingId(incident._id);
    setForm({
      title: incident.title,
      resource: incident.resource?._id || '',
      severity: incident.severity || 'Medium',
      status: incident.status || 'Open',
      notes: incident.notes || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      if (editingId) {
        await api.updateIncident(editingId, form);
      } else {
        await api.createIncident(form);
      }
      setModalOpen(false);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this incident?')) return;
    try {
      setError('');
      await api.deleteIncident(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Incidents</h1>
          <p className="page-subtitle">Track and resolve incidents linked to cloud resources</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={openAdd}
          disabled={resources.length === 0}
          title={resources.length === 0 ? 'Add a resource first' : ''}
        >
          + Report Incident
        </button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {resources.length === 0 && !loading && (
        <div className="alert-error" style={{ background: 'rgba(245,158,11,0.12)', borderColor: 'rgba(245,158,11,0.35)', color: '#fde68a' }}>
          Add at least one cloud resource before reporting an incident.
        </div>
      )}

      <div className="filters-bar">
        <select
          value={filters.severity}
          onChange={(e) => setFilters({ ...filters, severity: e.target.value })}
        >
          <option value="">All Severities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Investigating">Investigating</option>
          <option value="Resolved">Resolved</option>
        </select>

        {(filters.severity || filters.status) && (
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setFilters({ severity: '', status: '' })}
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="panel">
        {loading ? (
          <div className="loading-state">Loading incidents...</div>
        ) : incidents.length === 0 ? (
          <div className="empty-state">No incidents found.</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Resource</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((inc) => (
                  <tr key={inc._id}>
                    <td>{inc.title}</td>
                    <td>{inc.resource?.name || 'Unknown'}</td>
                    <td>
                      <span className={`badge badge-${(inc.severity || 'low').toLowerCase()}`}>
                        {inc.severity || 'Low'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-${(inc.status || 'open').toLowerCase()}`}>
                        {inc.status}
                      </span>
                    </td>
                    <td>{inc.notes || '—'}</td>
                    <td className="actions-cell">
                      <button className="btn btn-secondary btn-sm" onClick={() => openEdit(inc)}>
                        Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(inc._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingId ? 'Edit Incident' : 'Report Incident'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. High CPU spike on API node"
                />
              </div>
              <div className="form-group">
                <label>Affected Resource</label>
                <select
                  required
                  value={form.resource}
                  onChange={(e) => setForm({ ...form, resource: e.target.value })}
                >
                  {resources.map((r) => (
                    <option key={r._id} value={r._id}>
                      {r.name} ({r.provider} · {r.environment})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Severity</label>
                <select
                  value={form.severity}
                  onChange={(e) => setForm({ ...form, severity: e.target.value })}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Open">Open</option>
                  <option value="Investigating">Investigating</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
              <div className="form-group">
                <label>Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional details or remediation notes..."
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}