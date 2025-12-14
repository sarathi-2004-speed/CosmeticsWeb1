import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import FeedbackMessage from '../components/FeedbackMessage.jsx';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ message: '', type: 'success' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback({ message: '', type: 'success' });

    try {
      await api.post('auth/forgot-password/', { email });
      setFeedback({
        message: 'Password reset link sent to your email.',
        type: 'success',
      });
    } catch (err) {
      setFeedback({
        message: err.response?.data?.detail || 'Failed to send reset link. Try again.',
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 500 }}>
      <h1 className="mb-4 text-center">Forgot Password</h1>

      <FeedbackMessage
        message={feedback.message}
        type={feedback.type}
        onClose={() => setFeedback({ message: '', type: 'success' })}
      />

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            id="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your registered email"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>

      <div className="mt-3 text-center">
        <Link to="/signin">Back to Sign In</Link>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
