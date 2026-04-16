import { useState, useEffect } from 'react';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { FiUsers, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Challenges.css';

const typeFilters = [
  { key: 'all', label: 'All' },
  { key: 'daily', label: '📅 Daily' },
  { key: 'weekly', label: '📆 Weekly' },
  { key: 'monthly', label: '🗓️ Monthly' },
];

const Challenges = () => {
  const [challenges, setChallenges] = useState([]);
  const [activeType, setActiveType] = useState('all');
  const [loading, setLoading] = useState(true);
  const { refreshUser } = useAuth();

  const fetchChallenges = async () => {
    try {
      const { data } = await API.get('/challenges');
      setChallenges(data);
    } catch (error) {
      toast.error('Failed to load challenges');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChallenges();
  }, []);

  const handleJoin = async (challengeId) => {
    try {
      await API.post(`/challenges/${challengeId}/join`);
      toast.success('Joined the challenge! Good luck! 🌱');
      fetchChallenges();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to join');
    }
  };

  const handleComplete = async (challengeId) => {
    try {
      const { data } = await API.post(`/challenges/${challengeId}/complete`);
      toast.success(`${data.message} +${data.pointsEarned} eco-points!`);
      if (data.newBadges?.length > 0) {
        data.newBadges.forEach(badge => {
          toast.success(`🎖️ New Badge: ${badge.name}!`, { duration: 5000 });
        });
      }
      refreshUser();
      fetchChallenges();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to complete');
    }
  };

  const filtered = activeType === 'all'
    ? challenges
    : challenges.filter(c => c.type === activeType);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading challenges...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header animate-fade-in-up">
        <h1 className="page-title">🎯 Real-World Challenges</h1>
        <p className="page-subtitle">Take action for the planet and earn eco-points</p>
      </div>

      <div className="challenge-filters animate-fade-in-up delay-1">
        {typeFilters.map(f => (
          <button
            key={f.key}
            className={`type-filter-btn ${activeType === f.key ? 'active' : ''}`}
            onClick={() => setActiveType(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="challenge-grid">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🎯</div>
            <div className="empty-state-title">No challenges available</div>
          </div>
        ) : (
          filtered.map((challenge, i) => (
            <div
              className={`challenge-card glass-card animate-fade-in-up delay-${(i % 4) + 1}`}
              key={challenge._id}
              id={`challenge-${challenge._id}`}
            >
              <div className="challenge-card-header">
                <span className="challenge-icon">{challenge.icon}</span>
                <div className="challenge-badges">
                  <span className={`badge badge-${challenge.type === 'daily' ? 'sky' : challenge.type === 'weekly' ? 'amber' : 'purple'}`}>
                    {challenge.type}
                  </span>
                  <span className="badge badge-green">+{challenge.points} pts</span>
                </div>
              </div>

              <h3 className="challenge-title">{challenge.title}</h3>
              <p className="challenge-desc">{challenge.description}</p>

              {challenge.impact && (
                <div className="challenge-impact">
                  <span>🌍</span> {challenge.impact}
                </div>
              )}

              {challenge.instructions?.length > 0 && (
                <div className="challenge-steps">
                  <h4>How to complete:</h4>
                  <ol>
                    {challenge.instructions.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="challenge-footer">
                <div className="challenge-participants">
                  <FiUsers />
                  <span>{challenge.participantCount || 0} participants</span>
                </div>

                {challenge.userStatus === 'completed' ? (
                  <span className="challenge-status completed">
                    <FiCheckCircle /> Completed
                  </span>
                ) : challenge.userStatus === 'joined' ? (
                  <button
                    className="btn btn-gold btn-sm"
                    onClick={() => handleComplete(challenge._id)}
                  >
                    ✅ Mark Complete
                  </button>
                ) : (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleJoin(challenge._id)}
                  >
                    Join Challenge
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Challenges;
