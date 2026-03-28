import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { HighHeartRateEvent } from '../../types';
import './HighHeartRateEvents.css';
import '../../styles/shared.css';

export default function HighHeartRateEvents() {
  const [events, setEvents] = useState<HighHeartRateEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getHighHeartRateEvents()
      .then(setEvents)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="state-msg">Loading...</div>;
  if (error) return <div className="state-msg error">Error: {error}</div>;

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">High Heart Rate Events</h2>
          <p className="section-desc">Readings where heart rate exceeded 100 bpm</p>
        </div>
        <span className="badge badge-danger">{events.length} events</span>
      </div>

      {events.length === 0 ? (
        <div className="empty">No high heart rate events found.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Patient ID</th>
                <th>Timestamp</th>
                <th>Heart Rate</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e, i) => (
                <tr key={i}>
                  <td className="fw-medium">{e.patientName}</td>
                  <td className="text-muted">#{e.patientId}</td>
                  <td>{new Date(e.timestamp).toLocaleString()}</td>
                  <td>
                    <span className="heart-rate-badge">
                      <span className="heart-dot" />
                      {e.heartRate} bpm
                    </span>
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
