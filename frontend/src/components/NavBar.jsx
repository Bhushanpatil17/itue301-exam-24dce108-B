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
    <nav className="navbar">
      <div className="nav-left">
        <span className="brand">SwiftParcel</span>

        {!token && (
          <Link to="/" className="nav-link">
            Login
          </Link>
        )}

        {token && role === 'customer' && (
          <>
            <Link to="/book" className="nav-link">
              Book Parcel
            </Link>
            <Link to="/my-parcels" className="nav-link">
              My Parcels
            </Link>
          </>
        )}

        {token && role === 'agent' && (
          <Link to="/agent" className="nav-link">
            Agent Panel
          </Link>
        )}
      </div>

      {token && (
        <div className="nav-right">
          <span className="user-tag">
            {customer?.name} ({role})
          </span>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
