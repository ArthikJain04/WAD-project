import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { FiArrowRight, FiCheck, FiX, FiAward } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './QuizPlay.css';

const QuizPlay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [quiz, setQuiz] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const { data } = await API.get(`/quizzes/${id}`);
        setQuiz(data);
        setSelectedAnswers(new Array(data.questions.length).fill(-1));
      } catch (error) {
        toast.error('Failed to load quiz');
        navigate('/quizzes');
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  const handleSelect = (optionIndex) => {
    if (results) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQ] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQ < quiz.questions.length - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

  const handleSubmit = async () => {
    const unanswered = selectedAnswers.filter(a => a === -1).length;
    if (unanswered > 0) {
      toast.error(`You have ${unanswered} unanswered question(s)`);
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await API.post(`/quizzes/${id}/attempt`, {
        answers: selectedAnswers
      });
      setResults(data);
      setCurrentQ(0);
      setShowExplanation(true);
      refreshUser();

      if (data.scorePercentage >= 80) {
        toast.success(`Excellent! ${data.scorePercentage}% — You earned ${data.pointsEarned} eco-points! 🎉`);
      } else if (data.scorePercentage >= 50) {
        toast.success(`Good job! ${data.scorePercentage}% — ${data.pointsEarned} eco-points earned! 🌱`);
      } else {
        toast('Keep learning! You earned ' + data.pointsEarned + ' eco-points');
      }

      if (data.newBadges?.length > 0) {
        data.newBadges.forEach(badge => {
          toast.success(`🎖️ New Badge: ${badge.name}!`, { duration: 5000 });
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">Loading quiz...</p>
      </div>
    );
  }

  if (!quiz) return null;

  const question = quiz.questions[currentQ];
  const totalQ = quiz.questions.length;
  const progress = ((currentQ + 1) / totalQ) * 100;

  
  if (results && !showExplanation) {
    return (
      <div className="page-container">
        <div className="quiz-results-screen animate-bounce-in">
          <div className="results-emoji">
            {results.scorePercentage >= 80 ? '🏆' : results.scorePercentage >= 50 ? '🌱' : '📚'}
          </div>
          <h1 className="results-title">Quiz Complete!</h1>
          <h2 className="results-quiz-name">{results.quizTitle}</h2>

          <div className="results-score-ring">
            <svg viewBox="0 0 120 120" className="score-ring-svg">
              <circle cx="60" cy="60" r="52" className="score-ring-bg" />
              <circle
                cx="60" cy="60" r="52"
                className="score-ring-fill"
                style={{
                  strokeDasharray: `${(results.scorePercentage / 100) * 327} 327`
                }}
              />
            </svg>
            <div className="score-ring-text">
              <span className="score-percent">{results.scorePercentage}%</span>
              <span className="score-label">Score</span>
            </div>
          </div>

          <div className="results-stats">
            <div className="result-stat">
              <FiCheck className="correct-icon" />
              <span>{results.correctAnswers} / {results.totalQuestions} Correct</span>
            </div>
            <div className="result-stat">
              <FiAward className="points-earned-icon" />
              <span>+{results.pointsEarned} Eco-Points</span>
            </div>
          </div>

          {results.newBadges?.length > 0 && (
            <div className="new-badges-section">
              <h3>🎖️ New Badges Earned!</h3>
              <div className="new-badges-list">
                {results.newBadges.map(badge => (
                  <div key={badge._id} className="new-badge-item">
                    <span className="badge-emoji">{badge.icon}</span>
                    <span className="badge-name-text">{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="results-actions">
            <button className="btn btn-primary" onClick={() => setShowExplanation(true)}>
              Review Answers
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/quizzes')}>
              Back to Quizzes
            </button>
          </div>
        </div>
      </div>
    );
  }


  if (results && showExplanation) {
    const reviewQ = results.results[currentQ];
    return (
      <div className="page-container">
        <div className="quiz-play-container">
          <div className="quiz-header">
            <h2 className="quiz-play-title">📝 {quiz.title} — Review</h2>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="quiz-progress-text">
              Question {currentQ + 1} of {totalQ}
            </div>
          </div>

          <div className="question-card glass-card animate-fade-in">
            <h3 className="question-text">{reviewQ.question}</h3>
            <div className="options-list">
              {reviewQ.options.map((option, idx) => (
                <div
                  key={idx}
                  className={`option-item review
                    ${idx === reviewQ.correctAnswer ? 'correct' : ''}
                    ${idx === reviewQ.selectedAnswer && !reviewQ.isCorrect ? 'wrong' : ''}
                    ${idx === reviewQ.selectedAnswer ? 'selected' : ''}
                  `}
                >
                  <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                  <span className="option-text">{option}</span>
                  {idx === reviewQ.correctAnswer && <FiCheck className="option-check" />}
                  {idx === reviewQ.selectedAnswer && !reviewQ.isCorrect && <FiX className="option-wrong" />}
                </div>
              ))}
            </div>

            {reviewQ.explanation && (
              <div className="explanation-box">
                <strong>💡 Explanation:</strong> {reviewQ.explanation}
              </div>
            )}
          </div>

          <div className="quiz-nav-buttons">
            <button className="btn btn-secondary" onClick={handlePrev} disabled={currentQ === 0}>
              ← Previous
            </button>
            {currentQ < totalQ - 1 ? (
              <button className="btn btn-primary" onClick={handleNext}>
                Next →
              </button>
            ) : (
              <button className="btn btn-primary" onClick={() => navigate('/quizzes')}>
                Back to Quizzes
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

 
  return (
    <div className="page-container">
      <div className="quiz-play-container animate-fade-in-up">
        <div className="quiz-header">
          <h2 className="quiz-play-title">{quiz.icon} {quiz.title}</h2>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <div className="quiz-progress-text">
            Question {currentQ + 1} of {totalQ} • {quiz.points} points
          </div>
        </div>

        <div className="question-card glass-card animate-fade-in" key={currentQ}>
          <h3 className="question-text">{question.question}</h3>
          <div className="options-list">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                className={`option-item ${selectedAnswers[currentQ] === idx ? 'selected' : ''}`}
                onClick={() => handleSelect(idx)}
                id={`option-${idx}`}
              >
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="option-text">{option}</span>
                {selectedAnswers[currentQ] === idx && <FiCheck className="option-check" />}
              </button>
            ))}
          </div>
        </div>

        <div className="question-dots">
          {quiz.questions.map((_, idx) => (
            <button
              key={idx}
              className={`q-dot ${idx === currentQ ? 'active' : ''} ${selectedAnswers[idx] !== -1 ? 'answered' : ''}`}
              onClick={() => setCurrentQ(idx)}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <div className="quiz-nav-buttons">
          <button className="btn btn-secondary" onClick={handlePrev} disabled={currentQ === 0}>
            ← Previous
          </button>
          {currentQ < totalQ - 1 ? (
            <button className="btn btn-primary" onClick={handleNext} disabled={selectedAnswers[currentQ] === -1}>
              Next <FiArrowRight />
            </button>
          ) : (
            <button
              className="btn btn-gold"
              onClick={handleSubmit}
              disabled={submitting}
              id="submit-quiz-btn"
            >
              {submitting ? 'Submitting...' : 'Submit Quiz 🎯'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizPlay;
