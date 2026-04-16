import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiLogOut, FiUser, FiZap } from 'react-icons/fi';
import { GiLeafSwirl } from 'react-icons/gi';
import './Navbar.css';

const Navbar = ({ onToggleSidebar }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isAuthPage = ['/login', '/register', '/'].includes(location.pathname);

  if (isAuthPage) return null;

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-left">
        <button className="sidebar-toggle btn-icon" onClick={onToggleSidebar} id="sidebar-toggle-btn">
          <FiMenu />
        </button>
        <Link to="/dashboard" className="navbar-brand">
          <GiLeafSwirl className="brand-icon" />
          <span className="brand-text">EcoQuest</span>
        </Link>
      </div>

      <div className="navbar-right">
        <div className="eco-points-display" id="navbar-eco-points">
          <FiZap className="points-icon" />
          <span className="points-value">{user?.ecoPoints || 0}</span>
          <span className="points-label">Eco-Points</span>
        </div>

        <div className="level-badge" id="navbar-level">
          <span className="level-text">Lv {user?.level || 1}</span>
        </div>

        <div className="navbar-user">
          <Link to="/profile" className="user-avatar" id="navbar-profile-link">
            <FiUser />
          </Link>
          <div className="user-info">
            <span className="user-name">{user?.name || 'Student'}</span>
            <span className="user-role">{user?.role || 'student'}</span>
          </div>
        </div>

        <button className="btn-icon logout-btn" onClick={logout} id="logout-btn" title="Logout">
          <FiLogOut />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
