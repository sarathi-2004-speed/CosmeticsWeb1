import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../services/api.js';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const ResetPasswordPage = () => {
  const { token } = useParams(); // e.g., /reset-password/:token
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ message: '', type: 'success' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setFeedback({ message: 'Passwords do not match', type: 'danger' });
      return;
    }

    setLoading(true);
    setFeedback({ message: '', type: 'success' });

    try {
      await api.post('auth/reset-password/', { token, password });
      setFeedback({ message: 'Password reset successful!', type: 'success' });
      setTimeout(() => navigate('/signin'), 2000);
    } catch (err) {
      setFeedback({
        message: err.response?.data?.detail || 'Failed to reset password. Try again.',
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 500 }}>
      <h1 className="mb-4 text-center">Reset Password</h1>

      <FeedbackMessage
        message={feedback.message}
        type={feedback.type}
        onClose={() => setFeedback({ message: '', type: 'success' })}
      />

      <form onSubmit={handleSubmit}>
        <div className="mb-3 position-relative">
          <label htmlFor="password" className="form-label">New Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter new password"
            required
          />
          <span
            className="position-absolute top-50 end-2 translate-middle-y"
            style={{ cursor: 'pointer' }}
            onClick={() => setShowPassword(prev => !prev)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <div className="mb-3 position-relative">
          <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
          <input
            type={showConfirm ? 'text' : 'password'}
            id="confirmPassword"
            className="form-control"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            required
          />
          <span
            className="position-absolute top-50 end-2 translate-middle-y"
            style={{ cursor: 'pointer' }}
            onClick={() => setShowConfirm(prev => !prev)}
          >
            {showConfirm ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Resetting...' : 'Reset Password'}
        </button>
      </form>

      <div className="mt-3 text-center">
        <Link to="/signin">Back to Sign In</Link>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
