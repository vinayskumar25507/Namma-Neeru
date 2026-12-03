import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { BANGALORE_WARDS } from '../constants/wards';
import StatusBadge from '../components/StatusBadge';

export default function ResidentDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('requests');
  const [requests, setRequests] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [reqForm, setReqForm] = useState({
    ward: user?.ward || BANGALORE_WARDS[0],
    address: '',
    capacityLiters: 6000,
    urgency: 'normal',
    notes: '',
  });

  const [compForm, setCompForm] = useState({
    ward: user?.ward || BANGALORE_WARDS[0],
    tankerRegNumber: '',
    capacityLiters: 6000,
    priceCharged: '',
    description: '',
  });

  const loadData = async () => {
    try {
      const [reqRes, compRes] = await Promise.all([
        api.get('/requests/my'),
        api.get('/complaints/my'),
      ]);
      setRequests(reqRes.data);
      setComplaints(compRes.data);
    } catch {
      setError('Failed to load your records.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await api.post('/requests', reqForm);
      setMessage('Water tanker request submitted successfully!');
      setReqForm({ ...reqForm, address: '', notes: '' });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit request');
    }
  };

  const handleCancel = async (id) => {
    try {
      await api.patch(`/requests/${id}/cancel`);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to cancel request');
    }
  };

  const handleComplaintSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await api.post('/complaints', compForm);
      setMessage('Overcharging complaint filed with BWSSB.');
      setCompForm({
        ...compForm,
        tankerRegNumber: '',
        priceCharged: '',
        description: '',
      });
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to file complaint');
    }
  };

  return (
    <div className="container page">
      <div className="page-header">
        <div>
          <h1>Resident Portal</h1>
          <p className="muted">Book regulated water tankers or report price gouging in Bangalore.</p>
        </div>
        <div className="tabs">
          <button
            className={activeTab === 'requests' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('requests')}
          >
            Tanker Requests ({requests.length})
          </button>
          <button
            className={activeTab === 'complaints' ? 'tab active' : 'tab'}
            onClick={() => setActiveTab('complaints')}
          >
            Price Complaints ({complaints.length})
          </button>
        </div>
      </div>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {activeTab === 'requests' ? (
        <div className="dashboard-grid">
          <div className="card">
            <h3>Request a Water Tanker</h3>
            <form onSubmit={handleRequestSubmit} className="form">
              <label>
                Bangalore Ward
                <select
                  value={reqForm.ward}
                  onChange={(e) => setReqForm({ ...reqForm, ward: e.target.value })}
                >
                  {BANGALORE_WARDS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Delivery Address
                <input
                  value={reqForm.address}
                  onChange={(e) => setReqForm({ ...reqForm, address: e.target.value })}
                  placeholder="Apartment / House No, Cross, Landmark"
                  required
                />
              </label>

              <div className="grid-2">
                <label>
                  Tanker Capacity
                  <select
                    value={reqForm.capacityLiters}
                    onChange={(e) =>
                      setReqForm({ ...reqForm, capacityLiters: Number(e.target.value) })
                    }
                  >
                    <option value={6000}>6,000 Litres (₹600)</option>
                    <option value={12000}>12,000 Litres (₹1,000)</option>
                  </select>
                </label>

                <label>
                  Urgency
                  <select
                    value={reqForm.urgency}
                    onChange={(e) => setReqForm({ ...reqForm, urgency: e.target.value })}
                  >
                    <option value="normal">Normal</option>
                    <option value="critical">Critical (No Water)</option>
                  </select>
                </label>
              </div>

              <label>
                Notes (Optional)
                <textarea
                  rows="2"
                  value={reqForm.notes}
                  onChange={(e) => setReqForm({ ...reqForm, notes: e.target.value })}
                  placeholder="Gate instructions or sump details"
                />
              </label>

              <button type="submit" className="btn btn-primary btn-full">
                Submit Request — Fair Cap ₹{reqForm.capacityLiters === 12000 ? '1,000' : '600'}
              </button>
            </form>
          </div>

          <div className="card">
            <h3>My Tanker Requests</h3>
            {requests.length === 0 ? (
              <p className="muted">No requests yet. Submit one on the left.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Ward & Address</th>
                      <th>Capacity</th>
                      <th>Status</th>
                      <th>Operator</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((r) => (
                      <tr key={r._id}>
                        <td>
                          <strong>{r.ward}</strong>
                          <div className="subtext">{r.address}</div>
                        </td>
                        <td>
                          {r.capacityLiters.toLocaleString()}L
                          <div className="subtext">₹{r.estimatedPrice}</div>
                        </td>
                        <td>
                          <StatusBadge status={r.status} />
                          {r.urgency === 'critical' && (
                            <div style={{ marginTop: 4 }}>
                              <StatusBadge status="critical" />
                            </div>
                          )}
                        </td>
                        <td>
                          {r.assignedOperator ? (
                            <>
                              <strong>{r.assignedOperator.name}</strong>
                              <div className="subtext">
                                {r.assignedOperator.vehicleNumber} • {r.assignedOperator.phone}
                              </div>
                            </>
                          ) : (
                            <span className="muted">Waiting</span>
                          )}
                        </td>
                        <td>
                          {r.status === 'pending' && (
                            <button
                              className="btn btn-danger btn-xs"
                              onClick={() => handleCancel(r._id)}
                            >
                              Cancel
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
      ) : (
        <div className="dashboard-grid">
          <div className="card">
            <h3>Report Tanker Overcharging</h3>
            <form onSubmit={handleComplaintSubmit} className="form">
              <label>
                Ward
                <select
                  value={compForm.ward}
                  onChange={(e) => setCompForm({ ...compForm, ward: e.target.value })}
                >
                  {BANGALORE_WARDS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Tanker Registration Number
                <input
                  value={compForm.tankerRegNumber}
                  onChange={(e) =>
                    setCompForm({ ...compForm, tankerRegNumber: e.target.value })
                  }
                  placeholder="KA-53-C-9921"
                  required
                />
              </label>

              <div className="grid-2">
                <label>
                  Capacity
                  <select
                    value={compForm.capacityLiters}
                    onChange={(e) =>
                      setCompForm({ ...compForm, capacityLiters: Number(e.target.value) })
                    }
                  >
                    <option value={6000}>6,000L</option>
                    <option value={12000}>12,000L</option>
                  </select>
                </label>

                <label>
                  Price Charged (₹)
                  <input
                    type="number"
                    min="1"
                    value={compForm.priceCharged}
                    onChange={(e) =>
                      setCompForm({ ...compForm, priceCharged: e.target.value })
                    }
                    placeholder="e.g., 2800"
                    required
                  />
                </label>
              </div>

              <label>
                Incident Details
                <textarea
                  rows="3"
                  value={compForm.description}
                  onChange={(e) =>
                    setCompForm({ ...compForm, description: e.target.value })
                  }
                  placeholder="Describe what happened..."
                  required
                />
              </label>

              <button type="submit" className="btn btn-primary btn-full">
                Submit Complaint
              </button>
            </form>
          </div>

          <div className="card">
            <h3>My Filed Complaints</h3>
            {complaints.length === 0 ? (
              <p className="muted">No complaints filed.</p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Tanker & Ward</th>
                      <th>Charged</th>
                      <th>Status</th>
                      <th>BWSSB Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map((c) => (
                      <tr key={c._id}>
                        <td>
                          <strong>{c.tankerRegNumber}</strong>
                          <div className="subtext">{c.ward}</div>
                        </td>
                        <td>
                          <strong>₹{c.priceCharged}</strong>
                          <div className="subtext">{c.capacityLiters}L</div>
                        </td>
                        <td>
                          <StatusBadge status={c.status} />
                        </td>
                        <td>{c.adminRemarks || <span className="muted">—</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
