import { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';

export default function AdminDashboard() {
  const [tab, setTab] = useState('operators');
  const [stats, setStats] = useState({ summary: {}, wardStats: [] });
  const [operators, setOperators] = useState([]);
  const [requests, setRequests] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [error, setError] = useState('');

  const loadAll = async () => {
    try {
      const [statsRes, opRes, reqRes, compRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/operators'),
        api.get('/admin/requests'),
        api.get('/complaints'),
      ]);
      setStats(statsRes.data);
      setOperators(opRes.data);
      setRequests(reqRes.data);
      setComplaints(compRes.data);
    } catch {
      setError('Failed to load admin analytics.');
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const toggleVerify = async (id) => {
    try {
      await api.patch(`/admin/operators/${id}/verify`);
      loadAll();
    } catch {
      setError('Failed to update operator verification');
    }
  };

  const updateComplaint = async (id, status) => {
    const remarks = window.prompt('Add BWSSB action remarks (optional):', 'Action initiated by zonal squad.');
    if (remarks === null) return;
    try {
      await api.patch(`/complaints/${id}`, { status, adminRemarks: remarks });
      loadAll();
    } catch {
      setError('Failed to update complaint');
    }
  };

  const s = stats.summary || {};

  return (
    <div className="container page">
      <div className="page-header">
        <div>
          <h1>BWSSB Control Dashboard</h1>
          <p className="muted">City-wide water tanker demand, operator verification, and price enforcement.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="kpi-grid">
        <div className="kpi-card">
          <span>Total Requests</span>
          <strong>{s.totalRequests ?? 0}</strong>
        </div>
        <div className="kpi-card">
          <span>Pending Dispatch</span>
          <strong>{s.pendingRequests ?? 0}</strong>
        </div>
        <div className="kpi-card">
          <span>Delivered</span>
          <strong>{s.deliveredRequests ?? 0}</strong>
        </div>
        <div className="kpi-card">
          <span>Verified Operators</span>
          <strong>
            {s.verifiedOperators ?? 0} / {s.totalOperators ?? 0}
          </strong>
        </div>
        <div className="kpi-card">
          <span>Open Price Complaints</span>
          <strong>{s.openComplaints ?? 0}</strong>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3>Top Water-Stressed Bangalore Wards</h3>
        {stats.wardStats.length === 0 ? (
          <p className="muted">No request data available yet.</p>
        ) : (
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <BarChart data={stats.wardStats} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="ward" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="requests" fill="#0284c7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="tabs" style={{ marginBottom: 16 }}>
        <button
          className={tab === 'operators' ? 'tab active' : 'tab'}
          onClick={() => setTab('operators')}
        >
          Tanker Operators ({operators.length})
        </button>
        <button
          className={tab === 'requests' ? 'tab active' : 'tab'}
          onClick={() => setTab('requests')}
        >
          All Requests ({requests.length})
        </button>
        <button
          className={tab === 'complaints' ? 'tab active' : 'tab'}
          onClick={() => setTab('complaints')}
        >
          Price Complaints ({complaints.length})
        </button>
      </div>

      {tab === 'operators' && (
        <div className="card">
          <h3>Registered Tanker Operators</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name & Email</th>
                  <th>Ward</th>
                  <th>Vehicle No.</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {operators.map((op) => (
                  <tr key={op._id}>
                    <td>
                      <strong>{op.name}</strong>
                      <div className="subtext">{op.email} • {op.phone}</div>
                    </td>
                    <td>{op.ward}</td>
                    <td>{op.vehicleNumber || '—'}</td>
                    <td>
                      <StatusBadge status={op.isVerified ? 'verified' : 'unverified'} />
                    </td>
                    <td>
                      <button
                        className={`btn btn-xs ${op.isVerified ? 'btn-danger' : 'btn-success'}`}
                        onClick={() => toggleVerify(op._id)}
                      >
                        {op.isVerified ? 'Revoke' : 'Verify Operator'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'requests' && (
        <div className="card">
          <h3>All City Water Requests</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ward & Address</th>
                  <th>Resident</th>
                  <th>Capacity</th>
                  <th>Operator</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r._id}>
                    <td>
                      <strong>{r.ward}</strong>
                      <div className="subtext">{r.address}</div>
                    </td>
                    <td>{r.resident?.name}</td>
                    <td>{r.capacityLiters.toLocaleString()}L</td>
                    <td>{r.assignedOperator ? r.assignedOperator.name : 'Unassigned'}</td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'complaints' && (
        <div className="card">
          <h3>Citizen Overcharging Complaints</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tanker & Ward</th>
                  <th>Resident</th>
                  <th>Charged</th>
                  <th>Details</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c._id}>
                    <td>
                      <strong>{c.tankerRegNumber}</strong>
                      <div className="subtext">{c.ward}</div>
                    </td>
                    <td>{c.resident?.name}</td>
                    <td>
                      <strong>₹{c.priceCharged}</strong>
                      <div className="subtext">{c.capacityLiters}L</div>
                    </td>
                    <td>
                      {c.description}
                      {c.adminRemarks && (
                        <div className="subtext">BWSSB: {c.adminRemarks}</div>
                      )}
                    </td>
                    <td>
                      <StatusBadge status={c.status} />
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          className="btn btn-outline btn-xs"
                          onClick={() => updateComplaint(c._id, 'reviewed')}
                        >
                          Review
                        </button>
                        <button
                          className="btn btn-primary btn-xs"
                          onClick={() => updateComplaint(c._id, 'action_taken')}
                        >
                          Take Action
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
