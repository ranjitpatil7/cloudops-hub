import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Dashboard({ onNavigate }) {
  const [resources, setResources] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [resData, incData] = await Promise.all([
        api.getResources(),
        api.getIncidents(),
      ]);
      setResources(resData);
      setIncidents(incData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <div className="loading-state">Loading dashboard...</div>;

  const totalCost = resources.reduce((sum, r) => sum + (Number(r.monthlyCost) || 0), 0);
  const runningCount = resources.filter((r) => r.status === 'Running').length;
  const idleCount = resources.filter((r) => r.status === 'Idle').length;
  const stoppedCount = resources.filter((r) => r.status === 'Stopped').length;
  const openIncidents = incidents.filter((i) => i.status === 'Open').length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">Overview of cloud infrastructure and active incidents</p>
        </div>
        <button className="btn btn-secondary" onClick={loadData}>Refresh</button>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Resources</div>
          <div className="stat-value primary">{resources.length}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Monthly Cost</div>
          <div className="stat-value">${totalCost.toFixed(2)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Running</div>
          <div className="stat-value success">{runningCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Idle</div>
          <div className="stat-value warning">{idleCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Stopped</div>
          <div className="stat-value">{stoppedCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Open Incidents</div>
          <div className="stat-value danger">{openIncidents}</div>
        </div>
      </div>

      <div className="panel">
        <div className="page-header" style={{ marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>Recent Incidents</h2>
          <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('incidents')}>
            View All
          </button>
        </div>
        {incidents.length === 0 ? (
          <div className="empty-state">No incidents recorded yet.</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Resource</th>
                  <th>Severity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {incidents.slice(0, 5).map((inc) => (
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}