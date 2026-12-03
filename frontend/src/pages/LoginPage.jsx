import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = await login(email, password);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'operator') navigate('/operator');
      else navigate('/resident');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h2>Sign In to NammaNeeru</h2>
        <p className="muted">Access your Resident, Operator, or BWSSB Admin portal.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form">
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>
          <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="demo-box">
          <small>Quick Demo Fill (after running seed):</small>
          <div className="demo-btns">
            <button type="button" onClick={() => fillDemo('ananya@example.com')}>
              Resident
            </button>
            <button type="button" onClick={() => fillDemo('ramesh.tanker@example.com')}>
              Operator
            </button>
            <button type="button" onClick={() => fillDemo('admin@nammaneeru.in')}>
              BWSSB Admin
            </button>
          </div>
        </div>

        <p className="auth-footer">
          New to NammaNeeru? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
