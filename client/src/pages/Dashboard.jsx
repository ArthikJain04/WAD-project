import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import { FiZap, FiBookOpen, FiTarget, FiAward, FiTrendingUp, FiArrowRight } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Dashboard.css';

const Dashboard = () => {
  const { user, refreshUser } = useAuth();
  const [stats, setStats] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, quizzesRes, challengesRes] = await Promise.all([
          API.get('/users/stats'),
          API.get('/quizzes'),
          API.get('/challenges')
        ]);
        setStats(statsRes.data);
        setQuizzes(quizzesRes.data.slice(0, 3));
        setChallenges(challengesRes.data.filter(c => !c.userStatus).slice(0, 3));
      } catch (error) {
        toast.error('Failed to load dashboard data');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
    refreshUser();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading your eco-dashboard...</p>
      </div>
    );
  }

  const levelProgress = user ? ((user.ecoPoints % 100) / 100) * 100 : 0;
  const pointsToNext = user ? (100 - (user.ecoPoints % 100)) : 100;

  const categoryIcons = {
    water: '💧', waste: '♻️', energy: '⚡',
    biodiversity: '🦋', climate: '🌡️', living: '🏡'
  };

  return (
    <div className="page-container">
      <div className="dashboard-welcome animate-fade-in-up">
        <div className="welcome-text">
          <h1 className="page-title">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="page-subtitle">Continue making a difference for the planet</p>
        </div>
        <div className="welcome-level-card">
          <div className="level-circle">
            <span className="level-number">{user?.level || 1}</span>
            <span className="level-label-sm">LEVEL</span>
          </div>
          <div className="level-info">
            <div className="level-progress-text">
              <span>{user?.ecoPoints || 0} EP</span>
              <span>{pointsToNext} pts to Lv {(user?.level || 1) + 1}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${levelProgress}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-4 dashboard-stats">
        <div className="stat-card animate-fade-in-up delay-1">
          <div className="stat-icon green"><FiZap /></div>
          <div>
            <div className="stat-value">{stats?.ecoPoints || 0}</div>
            <div className="stat-label">Eco Points</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in-up delay-2">
          <div className="stat-icon sky"><FiBookOpen /></div>
          <div>
            <div className="stat-value">{stats?.totalQuizzes || 0}</div>
            <div className="stat-label">Quizzes Done</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in-up delay-3">
          <div className="stat-icon amber"><FiTarget /></div>
          <div>
            <div className="stat-value">{stats?.totalChallenges || 0}</div>
            <div className="stat-label">Challenges</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in-up delay-4">
          <div className="stat-icon purple"><FiAward /></div>
          <div>
            <div className="stat-value">{stats?.totalBadges || 0}</div>
            <div className="stat-label">Badges</div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-section animate-fade-in-up delay-3">
          <div className="section-top">
            <h2 className="section-heading">📝 Available Quizzes</h2>
            <Link to="/quizzes" className="section-link">View All <FiArrowRight /></Link>
          </div>
          <div className="dashboard-cards">
            {quizzes.length === 0 ? (
              <div className="empty-state">
                <p>All quizzes completed! 🎉</p>
              </div>
            ) : (
              quizzes.map(quiz => (
                <Link to={`/quizzes/${quiz._id}`} key={quiz._id} className="dash-quiz-card glass-card">
                  <div className="dash-card-top">
                    <span className="dash-card-icon">{quiz.icon || categoryIcons[quiz.category]}</span>
                    <span className={`badge badge-${quiz.isCompleted ? 'green' : 'amber'}`}>
                      {quiz.isCompleted ? '✓ Done' : `+${quiz.points} pts`}
                    </span>
                  </div>
                  <h3 className="dash-card-title">{quiz.title}</h3>
                  <p className="dash-card-desc">{quiz.description.slice(0, 80)}...</p>
                  <div className="dash-card-meta">
                    <span className={`category-tag`} data-cat={quiz.category}>{quiz.category}</span>
                    <span className="difficulty-tag">{quiz.difficulty}</span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>


        <div className="dashboard-section animate-fade-in-up delay-4">
          <div className="section-top">
            <h2 className="section-heading">🎯 Active Challenges</h2>
            <Link to="/challenges" className="section-link">View All <FiArrowRight /></Link>
          </div>
          <div className="dashboard-cards">
            {challenges.length === 0 ? (
              <div className="empty-state">
                <p>No new challenges available</p>
              </div>
            ) : (
              challenges.map(challenge => (
                <Link to="/challenges" key={challenge._id} className="dash-challenge-card glass-card">
                  <div className="dash-card-top">
                    <span className="dash-card-icon">{challenge.icon}</span>
                    <span className="badge badge-green">+{challenge.points} pts</span>
                  </div>
                  <h3 className="dash-card-title">{challenge.title}</h3>
                  <p className="dash-card-desc">{challenge.description.slice(0, 80)}...</p>
                  <div className="dash-card-meta">
                    <span className={`category-tag`} data-cat={challenge.category}>{challenge.category}</span>
                    <span className="type-tag">{challenge.type}</span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>


      {stats?.recentActivity?.length > 0 && (
        <div className="dashboard-section animate-fade-in-up delay-5">
          <h2 className="section-heading">📊 Recent Activity</h2>
          <div className="activity-list">
            {stats.recentActivity.map((activity, i) => (
              <div className="activity-item glass-card" key={i}>
                <span className="activity-icon">
                  {activity.type === 'quiz' ? '📝' : '🎯'}
                </span>
                <div className="activity-info">
                  <span className="activity-title">{activity.title}</span>
                  <span className="activity-date">
                    {new Date(activity.date).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </span>
                </div>
                <span className="activity-points">+{activity.points} pts</span>
              </div>
            ))}
          </div>
        </div>
      )}


      {stats?.rank && (
        <div className="rank-card glass-card animate-fade-in-up delay-6">
          <FiTrendingUp className="rank-icon" />
          <div className="rank-info">
            <span className="rank-label">Your Global Rank</span>
            <span className="rank-value">#{stats.rank}</span>
          </div>
          <Link to="/leaderboard" className="btn btn-primary btn-sm">View Leaderboard</Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
