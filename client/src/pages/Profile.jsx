import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import { FiZap, FiBookOpen, FiTarget, FiAward, FiTrendingUp, FiCalendar } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Profile.css';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [badges, setBadges] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [profileRes, badgesRes, statsRes] = await Promise.all([
          API.get('/users/profile'),
          API.get('/users/badges'),
          API.get('/users/stats')
        ]);
        setProfile(profileRes.data);
        setBadges(badgesRes.data);
        setStats(statsRes.data);
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading profile...</p>
      </div>
    );
  }

  const levelProgress = user ? ((user.ecoPoints % 100) / 100) * 100 : 0;
  const rarityOrder = ['common', 'uncommon', 'rare', 'epic', 'legendary'];

  return (
    <div className="page-container">
     
      <div className="profile-header glass-card animate-fade-in-up">
        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {user?.name?.charAt(0)?.toUpperCase() || 'S'}
          </div>
          <div className="profile-info">
            <h1 className="profile-name">{user?.name}</h1>
            <p className="profile-school">🏫 {user?.school}</p>
            <div className="profile-meta">
              <span className="badge badge-green">{user?.role}</span>
              <span className="profile-joined">
                <FiCalendar /> Joined {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', {
                  month: 'short', year: 'numeric'
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="profile-level-section">
          <div className="profile-level-ring">
            <svg viewBox="0 0 100 100" className="level-ring-svg">
              <circle cx="50" cy="50" r="42" className="level-ring-bg" />
              <circle
                cx="50" cy="50" r="42"
                className="level-ring-fill"
                style={{
                  strokeDasharray: `${(levelProgress / 100) * 264} 264`
                }}
              />
            </svg>
            <div className="level-ring-content">
              <span className="level-ring-number">{user?.level || 1}</span>
              <span className="level-ring-label">LEVEL</span>
            </div>
          </div>
          <div className="profile-ep">
            <FiZap className="ep-icon" />
            <span className="ep-value">{user?.ecoPoints || 0}</span>
            <span className="ep-label">Eco-Points</span>
          </div>
        </div>
      </div>

  
      <div className="grid grid-4 profile-stats animate-fade-in-up delay-1">
        <div className="stat-card">
          <div className="stat-icon green"><FiZap /></div>
          <div>
            <div className="stat-value">{stats?.ecoPoints || 0}</div>
            <div className="stat-label">Total Points</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon sky"><FiBookOpen /></div>
          <div>
            <div className="stat-value">{stats?.totalQuizzes || 0}</div>
            <div className="stat-label">Quizzes Completed</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber"><FiTarget /></div>
          <div>
            <div className="stat-value">{stats?.totalChallenges || 0}</div>
            <div className="stat-label">Challenges Done</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><FiTrendingUp /></div>
          <div>
            <div className="stat-value">#{stats?.rank || '-'}</div>
            <div className="stat-label">Global Rank</div>
          </div>
        </div>
      </div>

      
      <div className="profile-section animate-fade-in-up delay-2">
        <h2 className="section-heading">🎖️ Badge Collection ({badges.filter(b => b.isEarned).length}/{badges.length})</h2>
        <div className="badges-grid">
          {badges
            .sort((a, b) => rarityOrder.indexOf(a.rarity) - rarityOrder.indexOf(b.rarity))
            .map((badge) => (
            <div
              className={`badge-card glass-card ${badge.isEarned ? 'earned' : 'locked'} rarity-border-${badge.rarity}`}
              key={badge._id}
            >
              <div className={`badge-icon-large ${badge.isEarned ? '' : 'locked-icon'}`}>
                {badge.icon}
              </div>
              <h4 className={`badge-card-name rarity-${badge.rarity}`}>{badge.name}</h4>
              <p className="badge-card-desc">{badge.description}</p>
              <div className="badge-card-footer">
                <span className={`badge-rarity rarity-${badge.rarity}`}>
                  {badge.rarity}
                </span>
                {badge.isEarned ? (
                  <span className="badge-earned-date">
                    Earned {new Date(badge.earnedAt).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short'
                    })}
                  </span>
                ) : (
                  <span className="badge-criteria">{badge.criteria}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

   
      {stats?.categoryPoints && Object.keys(stats.categoryPoints).length > 0 && (
        <div className="profile-section animate-fade-in-up delay-3">
          <h2 className="section-heading">📊 Points by Category</h2>
          <div className="category-breakdown">
            {Object.entries(stats.categoryPoints).map(([category, points]) => {
              const maxPoints = Math.max(...Object.values(stats.categoryPoints));
              const percentage = (points / maxPoints) * 100;
              const icons = { water: '💧', waste: '♻️', energy: '⚡', biodiversity: '🦋', climate: '🌡️', living: '🏡' };
              return (
                <div className="category-bar-item" key={category}>
                  <div className="cat-bar-label">
                    <span>{icons[category] || '🌍'} {category}</span>
                    <span className="cat-bar-points">{points} pts</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

   
      {stats?.recentActivity?.length > 0 && (
        <div className="profile-section animate-fade-in-up delay-4">
          <h2 className="section-heading">📋 Recent Activity</h2>
          <div className="activity-timeline">
            {stats.recentActivity.map((activity, i) => (
              <div className="timeline-item glass-card" key={i}>
                <div className="timeline-dot"></div>
                <span className="timeline-icon">
                  {activity.type === 'quiz' ? '📝' : '🎯'}
                </span>
                <div className="timeline-content">
                  <span className="timeline-title">{activity.title}</span>
                  <span className="timeline-date">
                    {new Date(activity.date).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </span>
                </div>
                <span className="timeline-points">+{activity.points} pts</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
