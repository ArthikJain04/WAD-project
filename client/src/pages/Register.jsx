import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GiLeafSwirl } from 'react-icons/gi';
import { FiMail, FiLock, FiUser, FiBookOpen, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    school: '',
    role: 'student'
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword, school, role } = formData;

    if (!name || !email || !password || !school) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await register({ name, email, password, school, role });
      toast.success('Welcome to EcoQuest! 🌍');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-orbs">
        <div className="auth-orb auth-orb-1"></div>
        <div className="auth-orb auth-orb-2"></div>
      </div>

      <div className="auth-container auth-container-wide animate-fade-in-up">
        <Link to="/" className="auth-logo">
          <GiLeafSwirl className="auth-logo-icon" />
          <span className="auth-logo-text">EcoQuest</span>
        </Link>

        <h1 className="auth-title">Join EcoQuest</h1>
        <p className="auth-subtitle">Start your journey to become an Eco Champion</p>

        <form className="auth-form" onSubmit={handleSubmit} id="register-form">
          <div className="auth-form-grid">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <div className="input-with-icon">
                <FiUser className="input-icon" />
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  id="register-name"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <div className="input-with-icon">
                <FiMail className="input-icon" />
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  id="register-email"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">School / College *</label>
              <div className="input-with-icon">
                <FiBookOpen className="input-icon" />
                <input
                  type="text"
                  name="school"
                  className="form-input"
                  placeholder="Your school or college name"
                  value={formData.school}
                  onChange={handleChange}
                  id="register-school"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">I am a</label>
              <select
                name="role"
                className="form-select"
                value={formData.role}
                onChange={handleChange}
                id="register-role"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher / Eco-Club Coordinator</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Password *</label>
              <div className="input-with-icon">
                <FiLock className="input-icon" />
                <input
                  type="password"
                  name="password"
                  className="form-input"
                  placeholder="Min 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  id="register-password"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password *</label>
              <div className="input-with-icon">
                <FiLock className="input-icon" />
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-input"
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  id="register-confirm-password"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg auth-submit"
            disabled={loading}
            id="register-submit"
          >
            {loading ? 'Creating Account...' : 'Create Account'} <FiArrowRight />
          </button>
        </form>

        <p className="auth-footer-text">
          Already have an account? <Link to="/login" className="auth-link">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
