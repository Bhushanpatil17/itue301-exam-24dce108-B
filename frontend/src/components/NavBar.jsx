import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, customer, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav
      style={{
        backgroundColor: '#0f172a',
        color: '#ffffff',
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <strong style={{ fontSize: '18px' }}>SwiftParcel</strong>
        {!token && (
          <Link to="/" style={{ color: '#e2e8f0', textDecoration: 'none' }}>
            Login
          </Link>
        )}
        {token && role === 'customer' && (
          <>
            <Link to="/book" style={{ color: '#e2e8f0', textDecoration: 'none' }}>
              Book Parcel
            </Link>
            <Link to="/my-parcels" style={{ color: '#e2e8f0', textDecoration: 'none' }}>
              My Parcels
            </Link>
          </>
        )}
        {token && role === 'agent' && (
          <Link to="/agent" style={{ color: '#e2e8f0', textDecoration: 'none' }}>
            Agent Panel
          </Link>
        )}
      </div>

      {token && (
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: '#cbd5e1' }}>
            {customer?.name} ({role})
          </span>
          <button
            onClick={handleLogout}
            className="btn"
            style={{ backgroundColor: '#475569', padding: '6px 12px' }}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
