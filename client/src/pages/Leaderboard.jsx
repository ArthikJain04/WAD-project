import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import { FiSearch } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Leaderboard.css';

const Leaderboard = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [currentUserRank, setCurrentUserRank] = useState(null);
  const [view, setView] = useState('global');
  const [schoolSearch, setSchoolSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      let url = '/leaderboard';
      if (view === 'school' && user?.school) {
        url = `/leaderboard/school/${encodeURIComponent(user.school)}`;
      }
      const { data } = await API.get(url);
      setLeaderboard(data.leaderboard || []);
      setCurrentUserRank(data.currentUserRank);
    } catch (error) {
      toast.error('Failed to load leaderboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [view]);

  const searchSchool = async () => {
    if (!schoolSearch.trim()) return;
    setLoading(true);
    try {
      const { data } = await API.get(`/leaderboard/school/${encodeURIComponent(schoolSearch)}`);
      setLeaderboard(data.leaderboard || []);
    } catch (error) {
      toast.error('Failed to search');
    } finally {
      setLoading(false);
    }
  };

  const medalColors = ['🥇', '🥈', '🥉'];

  return (
    <div className="page-container">
      <div className="page-header animate-fade-in-up">
        <h1 className="page-title">🏆 Leaderboard</h1>
        <p className="page-subtitle">See how you rank against other eco-warriors</p>
      </div>

      <div className="leaderboard-controls animate-fade-in-up delay-1">
        <div className="view-toggle">
          <button
            className={`toggle-btn ${view === 'global' ? 'active' : ''}`}
            onClick={() => setView('global')}
          >
            🌍 Global
          </button>
          <button
            className={`toggle-btn ${view === 'school' ? 'active' : ''}`}
            onClick={() => setView('school')}
          >
            🏫 My School
          </button>
        </div>

        {view === 'school' && (
          <div className="school-search">
            <div className="search-box">
              <FiSearch className="search-icon" />
              <input
                type="text"
                className="form-input search-input"
                placeholder="Search other schools..."
                value={schoolSearch}
                onChange={(e) => setSchoolSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && searchSchool()}
              />
            </div>
            <button className="btn btn-primary btn-sm" onClick={searchSchool}>
              Search
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="loading-container" style={{ minHeight: '40vh' }}>
          <div className="spinner"></div>
        </div>
      ) : (
        <>
         
          {leaderboard.length >= 3 && (
            <div className="podium animate-fade-in-up delay-2">
              
              <div className="podium-place second">
                <div className="podium-avatar">{leaderboard[1].name.charAt(0)}</div>
                <span className="podium-medal">{medalColors[1]}</span>
                <span className="podium-name">{leaderboard[1].name}</span>
                <span className="podium-points">{leaderboard[1].ecoPoints} pts</span>
                <div className="podium-bar"></div>
              </div>

              <div className="podium-place first">
                <div className="podium-crown">👑</div>
                <div className="podium-avatar gold">{leaderboard[0].name.charAt(0)}</div>
                <span className="podium-medal">{medalColors[0]}</span>
                <span className="podium-name">{leaderboard[0].name}</span>
                <span className="podium-points">{leaderboard[0].ecoPoints} pts</span>
                <div className="podium-bar"></div>
              </div>


              <div className="podium-place third">
                <div className="podium-avatar">{leaderboard[2].name.charAt(0)}</div>
                <span className="podium-medal">{medalColors[2]}</span>
                <span className="podium-name">{leaderboard[2].name}</span>
                <span className="podium-points">{leaderboard[2].ecoPoints} pts</span>
                <div className="podium-bar"></div>
              </div>
            </div>
          )}


          <div className="leaderboard-table glass-card animate-fade-in-up delay-3">
            <div className="lb-header-row">
              <span className="lb-col-rank">Rank</span>
              <span className="lb-col-name">Student</span>
              <span className="lb-col-school">School</span>
              <span className="lb-col-level">Level</span>
              <span className="lb-col-badges">Badges</span>
              <span className="lb-col-points">Eco-Points</span>
            </div>

            {leaderboard.map((entry) => (
              <div
                className={`lb-row ${entry.isCurrentUser ? 'current-user' : ''}`}
                key={entry._id}
              >
                <span className="lb-col-rank">
                  {entry.rank <= 3 ? medalColors[entry.rank - 1] : `#${entry.rank}`}
                </span>
                <span className="lb-col-name">
                  <div className="lb-avatar">{entry.name.charAt(0)}</div>
                  <span>{entry.name}</span>
                  {entry.isCurrentUser && <span className="you-badge">You</span>}
                </span>
                <span className="lb-col-school">{entry.school}</span>
                <span className="lb-col-level">
                  <span className="lb-level">Lv {entry.level}</span>
                </span>
                <span className="lb-col-badges">{entry.badgeCount} 🎖️</span>
                <span className="lb-col-points">{entry.ecoPoints}</span>
              </div>
            ))}

            {leaderboard.length === 0 && (
              <div className="empty-state" style={{ padding: '40px' }}>
                <p>No students found</p>
              </div>
            )}
          </div>

          {currentUserRank && !leaderboard.find(e => e.isCurrentUser) && (
            <div className="your-rank-card glass-card animate-fade-in-up delay-4">
              <span>Your Rank: #{currentUserRank}</span>
              <span>Keep earning eco-points to climb up! 🚀</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Leaderboard;
