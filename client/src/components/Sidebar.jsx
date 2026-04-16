import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHome, FiBookOpen, FiTarget, FiAward,
  FiUser, FiX, FiPlus
} from 'react-icons/fi';
import { GiLeafSwirl } from 'react-icons/gi';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();

  const isAuthPage = ['/login', '/register', '/'].includes(location.pathname);
  if (isAuthPage) return null;

  const navItems = [
    { path: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { path: '/quizzes', icon: <FiBookOpen />, label: 'Quizzes' },
    { path: '/challenges', icon: <FiTarget />, label: 'Challenges' },
    { path: '/leaderboard', icon: <FiAward />, label: 'Leaderboard' },
    { path: '/profile', icon: <FiUser />, label: 'Profile' },
  ];

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`} id="main-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <GiLeafSwirl className="sidebar-brand-icon" />
            <span className="sidebar-brand-text">EcoQuest</span>
          </div>
          <button className="sidebar-close btn-icon" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="sidebar-user-card">
          <div className="sidebar-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || 'S'}
          </div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{user?.name || 'Student'}</span>
            <span className="sidebar-user-school">{user?.school || 'School'}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">MENU</div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
              id={`nav-${item.label.toLowerCase()}`}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span className="sidebar-link-label">{item.label}</span>
            </NavLink>
          ))}

          {user?.role === 'teacher' && (
            <>
              <div className="nav-section-label" style={{ marginTop: '16px' }}>TEACHER</div>
              <NavLink
                to="/quizzes"
                className="sidebar-link"
                onClick={onClose}
              >
                <span className="sidebar-link-icon"><FiPlus /></span>
                <span className="sidebar-link-label">Create Quiz</span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-eco-tip">
            <span className="tip-icon">💡</span>
            <p className="tip-text">Did you know? Protecting just 30% of Earth's land and ocean could prevent mass extinction.</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
