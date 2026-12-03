import { Link, useNavigate } from 'react-router-dom';
import { Droplets, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const dashboardPath = user
    ? user.role === 'admin'
      ? '/admin'
      : user.role === 'operator'
      ? '/operator'
      : '/resident'
    : '/';

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to={dashboardPath} className="brand">
          <Droplets size={24} className="brand-icon" />
          <span>NammaNeeru</span>
          <span className="brand-tag">BLR</span>
        </Link>

        <nav className="nav-links">
          {user ? (
            <>
              <span className="user-pill">
                {user.name} <small>({user.role})</small>
              </span>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
