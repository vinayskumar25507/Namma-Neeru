import { useState, useEffect } from 'react';
import api from '../services/api';
import { BANGALORE_WARDS } from '../constants/wards';
import StatusBadge from '../components/StatusBadge';

export default function OperatorDashboard() {
  const [wardFilter, setWardFilter] = useState('All');
  const [data, setData] = useState({ isVerified: false, available: [], myJobs: [] });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadRequests = async (ward = wardFilter) => {
    try {
      const res = await api.get(`/requests/operator?ward=${encodeURIComponent(ward)}`);
      setData(res.data);
    } catch {
      setError('Failed to load dispatch requests.');
    }
  };

  useEffect(() => {
    loadRequests(wardFilter);
  }, [wardFilter]);

  const handleAccept = async (id) => {
    setMessage('');
    setError('');
    try {
      await api.patch(`/requests/${id}/accept`);
      setMessage('Request accepted! Contact the resident to complete delivery.');
      loadRequests();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to accept request');
    }
  };

  const handleDeliver = async (id) => {
    setMessage('');
    setError('');
    try {
      await api.patch(`/requests/${id}/deliver`);
      setMessage('Delivery marked as completed!');
      loadRequests();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to mark delivered');
    }
  };

  return (
    <div className="container page">
      <div className="page-header">
        <div>
          <h1>Tanker Operator Dispatch</h1>
          <p className="muted">Accept pending Bangalore water requests and update delivery status.</p>
        </div>
        <div className="filter-row">
          <StatusBadge status={data.isVerified ? 'verified' : 'unverified'} />
          <select value={wardFilter} onChange={(e) => setWardFilter(e.target.value)}>
            <option value="All">All Bangalore Wards</option>
            {BANGALORE_WARDS.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!data.isVerified && (
        <div className="alert alert-warning">
          Your account is awaiting BWSSB Admin verification. You can browse pending
          requests, and once verified you will be able to accept jobs.
        </div>
      )}
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card" style={{ marginBottom: 24 }}>
        <h3>Available Pending Requests ({data.available.length})</h3>
        {data.available.length === 0 ? (
          <p className="muted">No pending requests in this ward right now.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ward & Address</th>
                  <th>Resident</th>
                  <th>Capacity & Rate</th>
                  <th>Urgency</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.available.map((r) => (
                  <tr key={r._id}>
                    <td>
                      <strong>{r.ward}</strong>
                      <div className="subtext">{r.address}</div>
                      {r.notes && <div className="subtext">Note: {r.notes}</div>}
                    </td>
                    <td>
                      {r.resident?.name}
                      <div className="subtext">{r.resident?.phone}</div>
                    </td>
                    <td>
                      {r.capacityLiters.toLocaleString()}L (₹{r.estimatedPrice})
                    </td>
                    <td>
                      <StatusBadge status={r.urgency} />
                    </td>
                    <td>
                      <button
                        className="btn btn-primary btn-xs"
                        disabled={!data.isVerified}
                        onClick={() => handleAccept(r._id)}
                      >
                        Accept Job
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="card">
        <h3>My Assigned & Completed Deliveries ({data.myJobs.length})</h3>
        {data.myJobs.length === 0 ? (
          <p className="muted">You have not accepted any jobs yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ward & Address</th>
                  <th>Resident Contact</th>
                  <th>Capacity</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.myJobs.map((r) => (
                  <tr key={r._id}>
                    <td>
                      <strong>{r.ward}</strong>
                      <div className="subtext">{r.address}</div>
                    </td>
                    <td>
                      {r.resident?.name}
                      <div className="subtext">{r.resident?.phone}</div>
                    </td>
                    <td>{r.capacityLiters.toLocaleString()}L</td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>
                      {r.status === 'assigned' && (
                        <button
                          className="btn btn-success btn-xs"
                          onClick={() => handleDeliver(r._id)}
                        >
                          Mark Delivered
                        </button>
                      )}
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
