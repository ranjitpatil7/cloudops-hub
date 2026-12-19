const API_BASE = 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data.message) message = data.message;
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(message);
  }

  return res.json();
}

export function buildQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) search.append(key, value);
  });
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

export const api = {
  // Resources
  getResources: (filters) => request(`/resources${buildQuery(filters)}`),
  createResource: (data) =>
    request('/resources', { method: 'POST', body: JSON.stringify(data) }),
  updateResource: (id, data) =>
    request(`/resources/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteResource: (id) =>
    request(`/resources/${id}`, { method: 'DELETE' }),

  // Incidents
  getIncidents: (filters) => request(`/incidents${buildQuery(filters)}`),
  createIncident: (data) =>
    request('/incidents', { method: 'POST', body: JSON.stringify(data) }),
  updateIncident: (id, data) =>
    request(`/incidents/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteIncident: (id) =>
    request(`/incidents/${id}`, { method: 'DELETE' }),
};