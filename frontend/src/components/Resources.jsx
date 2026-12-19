import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

const EMPTY_FORM = {
  name: '',
  provider: 'AWS',
  environment: 'Dev',
  monthlyCost: '',
  status: 'Running',
};

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [filters, setFilters] = useState({ provider: '', environment: '', status: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadResources = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await api.getResources(filters);
      setResources(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadResources();
  }, [loadResources]);

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (resource) => {
    setEditingId(resource._id);
    setForm({
      name: resource.name,
      provider: resource.provider,
      environment: resource.environment,
      monthlyCost: resource.monthlyCost,
      status: resource.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      const payload = {
        ...form,
        monthlyCost: Number(form.monthlyCost),
      };
      if (editingId) {
        await api.updateResource(editingId, payload);
      } else {
        await api.createResource(payload);
      }
      setModalOpen(false);
      await loadResources();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    try {
      setError('');
      await api.deleteResource(id);
      await loadResources();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Resources</h1>
          <p className="page-subtitle">Manage cloud infrastructure across providers and environments</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Resource</button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <div className="filters-bar">
        <select
          value={filters.provider}
          onChange={(e) => setFilters({ ...filters, provider: e.target.value })}
        >
          <option value="">All Providers</option>
          <option value="AWS">AWS</option>
          <option value="GCP">GCP</option>
          <option value="Azure">Azure</option>
          <option value="Other">Other</option>
        </select>

        <select
          value={filters.environment}
          onChange={(e) => setFilters({ ...filters, environment: e.target.value })}
        >
          <option value="">All Environments</option>
          <option value="Dev">Dev</option>
          <option value="Staging">Staging</option>
          <option value="Prod">Prod</option>
        </select>

        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All Statuses</option>
          <option value="Running">Running</option>
          <option value="Idle">Idle</option>
          <option value="Stopped">Stopped</option>
        </select>

        {(filters.provider || filters.environment || filters.status) && (
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setFilters({ provider: '', environment: '', status: '' })}
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="panel">
        {loading ? (
          <div className="loading-state">Loading resources...</div>
        ) : resources.length === 0 ? (
          <div className="empty-state">No resources found. Click &quot;+ Add Resource&quot; to create one.</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Provider</th>
                  <th>Environment</th>
                  <th>Monthly Cost</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {resources.map((r) => (
                  <tr key={r._id}>
                    <td>{r.name}</td>
                    <td>{r.provider}</td>
                    <td>{r.environment}</td>
                    <td>${Number(r.monthlyCost).toFixed(2)}</td>
                    <td>
                      <span className={`badge badge-${(r.status || 'running').toLowerCase()}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button className="btn btn-secondary btn-sm" onClick={() => openEdit(r)}>
                        Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(r._id)}>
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
            <h2>{editingId ? 'Edit Resource' : 'Add Resource'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. prod-api-server"
                />
              </div>
              <div className="form-group">
                <label>Provider</label>
                <select
                  value={form.provider}
                  onChange={(e) => setForm({ ...form, provider: e.target.value })}
                >
                  <option value="AWS">AWS</option>
                  <option value="GCP">GCP</option>
                  <option value="Azure">Azure</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Environment</label>
                <select
                  value={form.environment}
                  onChange={(e) => setForm({ ...form, environment: e.target.value })}
                >
                  <option value="Dev">Dev</option>
                  <option value="Staging">Staging</option>
                  <option value="Prod">Prod</option>
                </select>
              </div>
              <div className="form-group">
                <label>Monthly Cost (USD)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={form.monthlyCost}
                  onChange={(e) => setForm({ ...form, monthlyCost: e.target.value })}
                  placeholder="0.00"
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option value="Running">Running</option>
                  <option value="Idle">Idle</option>
                  <option value="Stopped">Stopped</option>
                </select>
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