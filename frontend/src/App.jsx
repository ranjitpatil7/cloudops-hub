import { useState } from 'react';
import Dashboard from './components/Dashboard';
import Resources from './components/Resources';
import Incidents from './components/Incidents';

export default function App() {
  const [page, setPage] = useState('dashboard');

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-dot" />
          <span>CloudOps Hub</span>
        </div>
        <nav className="nav-links">
          <button
            className={`nav-btn ${page === 'dashboard' ? 'active' : ''}`}
            onClick={() => setPage('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={`nav-btn ${page === 'resources' ? 'active' : ''}`}
            onClick={() => setPage('resources')}
          >
            Resources
          </button>
          <button
            className={`nav-btn ${page === 'incidents' ? 'active' : ''}`}
            onClick={() => setPage('incidents')}
          >
            Incidents
          </button>
        </nav>
      </aside>

      <main className="main-content">
        {page === 'dashboard' && <Dashboard onNavigate={setPage} />}
        {page === 'resources' && <Resources />}
        {page === 'incidents' && <Incidents />}
      </main>
    </div>
  );
}