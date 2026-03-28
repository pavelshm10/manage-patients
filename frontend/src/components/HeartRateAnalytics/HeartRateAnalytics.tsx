import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Patient, HeartRateAnalytics as Analytics } from '../../types';
import './HeartRateAnalytics.css';
import '../../styles/shared.css';

export default function HeartRateAnalytics() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getPatients().then((data) => {
      setPatients(data);
      if (data.length > 0) setSelectedId(data[0].id);
    });
  }, []);

  const handleFetch = () => {
    if (!selectedId) return;
    setLoading(true);
    setError(null);
    api
      .getAnalytics(selectedId, startDate || undefined, endDate || undefined)
      .then(setAnalytics)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Heart Rate Analytics</h2>
          <p className="section-desc">Average, max, and min heart rate per patient in a time range</p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="filter-group">
          <label className="filter-label">Patient</label>
          <select
            className="filter-input"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Start Date</label>
          <input
            type="datetime-local"
            className="filter-input"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label className="filter-label">End Date</label>
          <input
            type="datetime-local"
            className="filter-input"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <button className="btn-primary" onClick={handleFetch} disabled={loading}>
          {loading ? 'Fetching...' : 'Get Analytics'}
        </button>
      </div>

      {error && <div className="state-msg error">{error}</div>}

      {analytics && (
        <div className="analytics-result">
          <div className="analytics-header">
            <span className="analytics-name">{analytics.patientName}</span>
            <span className="text-muted" style={{ fontSize: '0.875rem' }}>
              {analytics.readingCount} reading{analytics.readingCount !== 1 ? 's' : ''} in range
            </span>
          </div>

          {analytics.readingCount === 0 ? (
            <div className="empty">No readings found in the selected time range.</div>
          ) : (
            <div className="stats-grid">
              <StatCard label="Average" value={analytics.average} unit="bpm" color="blue" />
              <StatCard label="Maximum" value={analytics.max} unit="bpm" color="red" />
              <StatCard label="Minimum" value={analytics.min} unit="bpm" color="green" />
            </div>
          )}

          {(analytics.startDate || analytics.endDate) && (
            <p className="range-info">
              Range:{' '}
              {analytics.startDate ? new Date(analytics.startDate).toLocaleString() : 'Beginning'}{' '}
              &mdash;{' '}
              {analytics.endDate ? new Date(analytics.endDate).toLocaleString() : 'Now'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  unit,
  color,
}: {
  label: string;
  value: number | null;
  unit: string;
  color: 'blue' | 'red' | 'green';
}) {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <span className="stat-label">{label}</span>
      <span className="stat-value">
        {value !== null ? value : '—'}{' '}
        {value !== null && <span className="stat-unit">{unit}</span>}
      </span>
    </div>
  );
}
