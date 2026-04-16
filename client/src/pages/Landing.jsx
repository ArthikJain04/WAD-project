import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiArrowRight, FiBookOpen, FiTarget, FiAward, FiUsers, FiTrendingUp, FiGlobe } from 'react-icons/fi';
import { GiLeafSwirl } from 'react-icons/gi';
import './Landing.css';

const Landing = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <FiBookOpen />,
      title: 'Interactive Quizzes',
      desc: 'Learn about water, waste, energy, biodiversity, and climate through engaging quizzes with instant feedback.',
      color: 'sky'
    },
    {
      icon: <FiTarget />,
      title: 'Real-World Challenges',
      desc: 'Plant trees, segregate waste, save energy — complete real environmental tasks and earn points.',
      color: 'green'
    },
    {
      icon: <FiAward />,
      title: 'Earn Digital Badges',
      desc: 'Unlock 10+ achievement badges from Common to Legendary as you progress your eco-journey.',
      color: 'amber'
    },
    {
      icon: <FiUsers />,
      title: 'School Competitions',
      desc: 'Compete with classmates on school-level leaderboards and become your school\'s Eco Champion.',
      color: 'purple'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Track Your Impact',
      desc: 'Monitor eco-points, level up, and see your environmental impact grow over time.',
      color: 'teal'
    },
    {
      icon: <FiGlobe />,
      title: 'SDG Aligned',
      desc: 'Content aligned with UN SDGs and India\'s NEP 2020 for experiential environmental learning.',
      color: 'red'
    }
  ];

  const stats = [
    { value: '70%', label: 'Higher Retention', sub: 'with gamified learning (UNESCO)' },
    { value: '6', label: 'Quiz Categories', sub: 'covering all environmental topics' },
    { value: '10+', label: 'Achievement Badges', sub: 'from Common to Legendary' },
    { value: '8', label: 'Real Challenges', sub: 'real-world eco tasks' }
  ];

  return (
    <div className="landing-page">
      {/* Animated background particles */}
      <div className="landing-bg">
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
      </div>

      {/* Landing Navbar */}
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-logo">
            <GiLeafSwirl className="landing-logo-icon" />
            <span className="landing-logo-text">EcoQuest</span>
          </Link>
          <div className="landing-nav-actions">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary" id="landing-dashboard-btn">
                Go to Dashboard <FiArrowRight />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary" id="landing-login-btn">Log In</Link>
                <Link to="/register" className="btn btn-primary" id="landing-register-btn">
                  Get Started <FiArrowRight />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-content">
          <div className="hero-badge animate-fade-in">
            <span>🌍</span> Gamified Environmental Education
          </div>
          <h1 className="hero-title animate-fade-in-up">
            Learn. Act.
            <span className="hero-gradient-text"> Save the Planet.</span>
          </h1>
          <p className="hero-desc animate-fade-in-up delay-2">
            An interactive platform that transforms environmental education into an exciting adventure.
            Complete quizzes, take on real-world challenges, earn eco-points, and compete with your classmates
            to become the ultimate Eco Champion.
          </p>
          <div className="hero-actions animate-fade-in-up delay-3">
            <Link to="/register" className="btn btn-primary btn-lg" id="hero-cta">
              Start Your Eco-Journey <FiArrowRight />
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg" id="hero-login">
              I have an account
            </Link>
          </div>
          <div className="hero-stats animate-fade-in-up delay-4">
            {stats.map((stat, i) => (
              <div className="hero-stat" key={i}>
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual animate-fade-in delay-2">
          <div className="hero-earth">
            <span className="earth-emoji">🌍</span>
          </div>
          <div className="hero-floating-icons">
            <span className="float-icon fi-1 animate-float">🌱</span>
            <span className="float-icon fi-2 animate-float delay-2">💧</span>
            <span className="float-icon fi-3 animate-float delay-4">⚡</span>
            <span className="float-icon fi-4 animate-float delay-1">🦋</span>
            <span className="float-icon fi-5 animate-float delay-3">♻️</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="section-header">
          <h2 className="section-title">How EcoQuest Works</h2>
          <p className="section-subtitle">An engaging approach to environmental learning that creates real impact</p>
        </div>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div className={`feature-card animate-fade-in-up delay-${i + 1}`} key={i}>
              <div className={`feature-icon-wrap ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-section" id="how-it-works">
        <div className="section-header">
          <h2 className="section-title">Your Journey to Eco-Champion</h2>
          <p className="section-subtitle">Four simple steps to make a real difference</p>
        </div>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <h3>Sign Up</h3>
            <p>Create your free account and join your school's eco-community.</p>
          </div>
          <div className="step-card">
            <div className="step-number">02</div>
            <h3>Learn & Quiz</h3>
            <p>Take interactive quizzes across 6 environmental categories.</p>
          </div>
          <div className="step-card">
            <div className="step-number">03</div>
            <h3>Take Action</h3>
            <p>Complete real-world challenges like planting trees and saving water.</p>
          </div>
          <div className="step-card">
            <div className="step-number">04</div>
            <h3>Compete & Win</h3>
            <p>Climb the leaderboard, earn badges, and become an Eco Legend!</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to make a difference? 🌍</h2>
          <p className="cta-desc">Join thousands of students taking action for the planet. Start earning eco-points today.</p>
          <Link to="/register" className="btn btn-gold btn-lg" id="cta-register">
            Join EcoQuest Now <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <GiLeafSwirl className="footer-logo" />
            <span>EcoQuest</span>
          </div>
          <p className="footer-text">Aligned with UN SDGs & India's NEP 2020 • Built with 💚 for the Planet</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
