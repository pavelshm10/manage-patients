import { useState } from 'react';
import { api } from '../../services/api';
import { Patient } from '../../types';
import './RequestTracking.css';
import '../../styles/shared.css';

export default function RequestTracking() {
  const [counts, setCounts] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fetched, setFetched] = useState(false);

  const refresh = () => {
    setLoading(true);
    setError(null);
    api
      .getRequestCounts()
      .then((data) => {
        setCounts(data);
        setFetched(true);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  const simulateRequest = (id: string) => {
    api.getPatientById(id).then(() => refresh());
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Patient Request Tracking</h2>
          <p className="section-desc">
            Tracks how many times each patient's data has been requested
          </p>
        </div>
        <button className="btn-primary" onClick={refresh} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh Counts'}
        </button>
      </div>

      {error && <div className="state-msg error">{error}</div>}

      {!fetched ? (
        <div className="empty">Click "Refresh Counts" to load request tracking data.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>ID</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Request Count</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {counts.map((p) => (
                <tr key={p.id}>
                  <td className="fw-medium">{p.name}</td>
                  <td className="text-muted">#{p.id}</td>
                  <td>{p.age}</td>
                  <td className="capitalize">{p.gender}</td>
                  <td>
                    <span className={`count-badge ${p.requestCount > 0 ? 'count-badge--active' : ''}`}>
                      {p.requestCount}
                    </span>
                  </td>
                  <td>
                    <button className="btn-ghost" onClick={() => simulateRequest(p.id)}>
                      Simulate Request
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
