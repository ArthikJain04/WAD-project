import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import { FiSearch, FiClock, FiStar } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Quizzes.css';

const categories = [
  { key: 'all', label: 'All', icon: '🌍' },
  { key: 'water', label: 'Water', icon: '💧' },
  { key: 'waste', label: 'Waste', icon: '♻️' },
  { key: 'energy', label: 'Energy', icon: '⚡' },
  { key: 'biodiversity', label: 'Biodiversity', icon: '🦋' },
  { key: 'climate', label: 'Climate', icon: '🌡️' },
  { key: 'living', label: 'Sustainable Living', icon: '🏡' },
];

const Quizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const { data } = await API.get('/quizzes');
        setQuizzes(data);
        setFiltered(data);
      } catch (error) {
        toast.error('Failed to load quizzes');
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  useEffect(() => {
    let result = quizzes;
    if (activeCategory !== 'all') {
      result = result.filter(q => q.category === activeCategory);
    }
    if (search) {
      result = result.filter(q =>
        q.title.toLowerCase().includes(search.toLowerCase()) ||
        q.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFiltered(result);
  }, [activeCategory, search, quizzes]);

  const difficultyColor = {
    easy: 'badge-green',
    medium: 'badge-amber',
    hard: 'badge-red'
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading quizzes...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header animate-fade-in-up">
        <h1 className="page-title">🧠 Environmental Quizzes</h1>
        <p className="page-subtitle">Test your knowledge across 6 environmental categories</p>
      </div>

   
      <div className="quiz-filters animate-fade-in-up delay-1">
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat.key}
              className={`category-tag ${activeCategory === cat.key ? 'active' : ''}`}
              data-cat={cat.key === 'all' ? undefined : cat.key}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search quizzes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="quiz-search"
          />
        </div>
      </div>

      <div className="quiz-grid">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <div className="empty-state-title">No quizzes found</div>
            <p>Try a different category or search term</p>
          </div>
        ) : (
          filtered.map((quiz, i) => (
            <Link
              to={quiz.isCompleted ? '#' : `/quizzes/${quiz._id}`}
              key={quiz._id}
              className={`quiz-card glass-card animate-fade-in-up delay-${(i % 6) + 1} ${quiz.isCompleted ? 'completed' : ''}`}
              id={`quiz-card-${quiz._id}`}
            >
              <div className="quiz-card-header">
                <span className="quiz-card-icon">{quiz.icon}</span>
                <div className="quiz-card-badges">
                  <span className={`badge ${difficultyColor[quiz.difficulty]}`}>
                    {quiz.difficulty}
                  </span>
                  {quiz.isCompleted && (
                    <span className="badge badge-green">✓ {quiz.userScore}%</span>
                  )}
                </div>
              </div>

              <h3 className="quiz-card-title">{quiz.title}</h3>
              <p className="quiz-card-desc">{quiz.description}</p>

              <div className="quiz-card-footer">
                <div className="quiz-meta-item">
                  <FiStar />
                  <span>{quiz.points} pts</span>
                </div>
                <div className="quiz-meta-item">
                  <FiClock />
                  <span>{Math.floor(quiz.timeLimit / 60)} min</span>
                </div>
                <div className="quiz-meta-item">
                  <span>{quiz.questions?.length || 5} Q</span>
                </div>
              </div>

              {!quiz.isCompleted && (
                <div className="quiz-card-cta">Start Quiz →</div>
              )}
            </Link>
          ))
        )}
      </div>
    </div>
  );
};

export default Quizzes;
