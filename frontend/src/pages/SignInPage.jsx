// import { useEffect, useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import { useAuth } from '../context/AuthContext.jsx';

// const SignInPage = () => {
//   const { login, authLoading, isAuthenticated } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [credentials, setCredentials] = useState({ username: '', password: '' });
//   const [error, setError] = useState('');

//   const from = location.state?.from?.pathname || '/';

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setCredentials((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setError('');
//     try {
//       await login(credentials);
//       navigate(from, { replace: true });
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   useEffect(() => {
//     if (isAuthenticated) {
//       navigate(from, { replace: true });
//     }
//   }, [from, isAuthenticated, navigate]);

//   return (
//     <div className="container py-5">
//       <div className="row justify-content-center">
//         <div className="col-md-6 col-lg-5">
//           <div className="border rounded-4 p-4 shadow-sm">
//             <h1 className="h3 text-center mb-4">Sign in to SS</h1>
//             <FeedbackMessage type="danger" message={error} onClose={() => setError('')} />
//             <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
//               <div>
//                 <label htmlFor="username" className="form-label">
//                   Username
//                 </label>
//                 <input
//                   type="text"
//                   id="username"
//                   name="username"
//                   className="form-control"
//                   value={credentials.username}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div>
//                 <label htmlFor="password" className="form-label">
//                   Password
//                 </label>
//                 <input
//                   type="password"
//                   id="password"
//                   name="password"
//                   className="form-control"
//                   value={credentials.password}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <button type="submit" className="btn btn-primary w-100 d-flex justify-content-center" disabled={authLoading}>
//                 {authLoading ? (
//                   <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
//                 ) : (
//                   'Sign In'
//                 )}
//               </button>
//             </form>
//             <p className="text-muted text-center mt-3">
//               New to SS? <Link to="/register">Create an account</Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignInPage;


// import { useEffect, useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { GoogleLogin } from '@react-oauth/google';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import { useAuth } from '../context/AuthContext.jsx';

// const SignInPage = () => {
//   const { login, googleLogin, authLoading, isAuthenticated } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [credentials, setCredentials] = useState({ username: '', password: '' });
//   const [error, setError] = useState('');

//   const from = location.state?.from?.pathname || '/';

//   const handleChange = (e) => setCredentials(prev => ({ ...prev, [e.target.name]: e.target.value }));

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       await login(credentials);
//       navigate(from, { replace: true });
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handleGoogleLogin = async (response) => {
//     setError('');
//     try {
//       await googleLogin(response.credential);
//       navigate(from, { replace: true });
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   useEffect(() => {
//     if (isAuthenticated) navigate(from, { replace: true });
//   }, [isAuthenticated]);

//   return (
//     <div className="container py-5">
//       <div className="row justify-content-center">
//         <div className="col-md-6 col-lg-5">
//           <div className="border rounded-4 p-4 shadow-sm">
//             <h1 className="h3 text-center mb-4">Sign in to SS</h1>
//             <FeedbackMessage type="danger" message={error} onClose={() => setError('')} />
//             <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
//               <input type="text" name="username" placeholder="Username" className="form-control" value={credentials.username} onChange={handleChange} required />
//               <input type="password" name="password" placeholder="Password" className="form-control" value={credentials.password} onChange={handleChange} required />
//               <button type="submit" className="btn btn-primary w-100" disabled={authLoading}>{authLoading ? 'Loading...' : 'Sign In'}</button>
//             </form>
//             <div className="text-center my-3">— OR —</div>
//             <div className="text-center">
//               <GoogleLogin onSuccess={handleGoogleLogin} onError={() => setError('Google Login Failed')} />
//             </div>
//             <p className="text-muted text-center mt-3">
//               New to SS? <Link to="/register">Create an account</Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignInPage;


// import { useState, useEffect } from 'react';
// import { useNavigate, useLocation, Link } from 'react-router-dom';
// import { GoogleLogin } from '@react-oauth/google';
// import { useAuth } from '../context/AuthContext.jsx';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';

// const SignInPage = () => {
//   const { login, googleLogin, authLoading, isAuthenticated } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const from = location.state?.from?.pathname || '/';

//   const [credentials, setCredentials] = useState({ username: '', password: '' });
//   const [error, setError] = useState('');

//   const handleChange = (e) =>
//     setCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }));

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       await login(credentials);
//       navigate(from, { replace: true });
//     } catch (err) {
//       setError('Invalid username or password');
//     }
//   };

//   const handleGoogleLoginSuccess = async (response) => {
//     try {
//       await googleLogin(response.credential);
//       navigate(from, { replace: true });
//     } catch (err) {
//       setError('Google login failed');
//     }
//   };

//   useEffect(() => {
//     if (isAuthenticated) navigate(from, { replace: true });
//   }, [isAuthenticated, from]);

//   return (
//     <div className="container py-5">
//       <div className="row justify-content-center">
//         <div className="col-md-6 col-lg-5">
//           <div className="border rounded-4 p-4 shadow-sm">
//             <h1 className="h3 text-center mb-4">Sign in</h1>

//             <FeedbackMessage
//               type="danger"
//               message={error}
//               onClose={() => setError('')}
//             />

//             <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
//               <input
//                 type="text"
//                 name="username"
//                 placeholder="Username"
//                 className="form-control"
//                 value={credentials.username}
//                 onChange={handleChange}
//                 required
//               />
//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 className="form-control"
//                 value={credentials.password}
//                 onChange={handleChange}
//                 required
//               />

//               <button
//                 type="submit"
//                 className="btn btn-primary w-100"
//                 disabled={authLoading}
//               >
//                 {authLoading ? 'Loading...' : 'Sign In'}
//               </button>
//             </form>

//             <div className="text-center my-3">— OR —</div>

//             <div className="text-center">
//               <GoogleLogin
//                 onSuccess={handleGoogleLoginSuccess}
//                 onError={() => setError('Google login failed')}
//               />
//             </div>

//             <p className="text-muted text-center mt-3">
//               New? <Link to="/register">Create an account</Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // export default SignInPage;


// import { GoogleLogin } from '@react-oauth/google';
// import { useAuth } from '../context/AuthContext.jsx';
// import { useNavigate } from 'react-router-dom';

// const SignInPage = () => {
//   const { googleLogin } = useAuth();
//   const navigate = useNavigate();

//   const handleGoogleSuccess = async (response) => {
//     try {
//       await googleLogin(response.credential);
//       navigate('/');
//     } catch (err) {
//       console.error('Google login failed', err);
//     }
//   };

//   return (
//     <div className="container py-5">
//       <h1>Sign in with Google</h1>
//       <GoogleLogin
//         onSuccess={handleGoogleSuccess}
//         onError={() => console.log('Login Failed')}
        
//       />
//     </div>
//   );
// };

// export default SignInPage;

// import { useState } from 'react';
// import { GoogleLogin } from '@react-oauth/google';
// import { useAuth } from '../context/AuthContext.jsx';
// import { useNavigate, Link } from 'react-router-dom';
// import api from '../services/api.js';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';

// const SignInPage = () => {
//   const { googleLogin } = useAuth();
//   const navigate = useNavigate();

//   const [credentials, setCredentials] = useState({ username: '', password: '' });
//   const [loading, setLoading] = useState(false);
//   const [feedback, setFeedback] = useState({ message: '', type: 'success' });
//   const [showPassword, setShowPassword] = useState(false);

//   const handleChange = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setFeedback({ message: '', type: 'success' });

//     try {
//       const { data } = await api.post('auth/login/', credentials);
//       localStorage.setItem('access_token', data.access);
//       localStorage.setItem('refresh_token', data.refresh);
//       navigate('/');
//     } catch (err) {
//       setFeedback({ message: err.response?.data?.detail || 'Login failed. Try again.', type: 'danger' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleGoogleSuccess = async (response) => {
//     try {
//       await googleLogin(response.credential);
//       navigate('/');
//     } catch {
//       setFeedback({ message: 'Google login failed', type: 'danger' });
//     }
//   };

//   return (
//     <div className="container py-5" style={{ maxWidth: 500 }}>
//       <h1 className="mb-4 text-center">Sign In</h1>

//       <FeedbackMessage
//         message={feedback.message}
//         type={feedback.type}
//         onClose={() => setFeedback({ message: '', type: 'success' })}
//       />

//       <form onSubmit={handleSubmit} className="mb-4">
//         <div className="mb-3">
//           <label htmlFor="username" className="form-label">Username / Email</label>
//           <input
//             type="text"
//             className="form-control"
//             id="username"
//             name="username"
//             value={credentials.username}
//             onChange={handleChange}
//             placeholder="Enter your username or email"
//             required
//           />
//         </div>

//         <div className="mb-3 position-relative">
//           <label htmlFor="password" className="form-label">Password</label>
//           <div className="input-group">
//             <input
//               type={showPassword ? 'text' : 'password'}
//               className="form-control"
//               id="password"
//               name="password"
//               value={credentials.password}
//               onChange={handleChange}
//               placeholder="Enter your password"
//               required
//             />
//             <span
//               className="input-group-text"
//               style={{ cursor: 'pointer' }}
//               onClick={() => setShowPassword((prev) => !prev)}
//             >
//               {showPassword ? <FaEyeSlash /> : <FaEye />}
//             </span>
//           </div>
//           <div className="form-text text-end mt-1">
//             <Link to="/forgot-password">Forgot Password?</Link>
//           </div>
//         </div>

//         <button type="submit" className="btn btn-primary w-100" disabled={loading}>
//           {loading ? 'Signing in...' : 'Sign In'}
//         </button>
//       </form>

//       <div className="text-center my-3">or</div>

//       <div className="d-flex justify-content-center mb-3">
//         <GoogleLogin
//           onSuccess={handleGoogleSuccess}
//           onError={() => setFeedback({ message: 'Google login failed', type: 'danger' })}
//         />
//       </div>

//       <div className="mt-3 text-center">
//         <span>Don't have an account? </span>
//         <Link to="/register">Register</Link>
//       </div>
//     </div>
//   );
// };

// export default SignInPage;
// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { GoogleLogin } from '@react-oauth/google';
// import { useAuth } from '../context/AuthContext.jsx';
// import FeedbackMessage from '../components/FeedbackMessage.jsx';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';

// const SignInPage = () => {
//   const { login, googleLogin } = useAuth();
//   const navigate = useNavigate();
//   const [credentials, setCredentials] = useState({ username: '', password: '' });
//   const [feedback, setFeedback] = useState({ message: '', type: 'success' });
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const handleChange = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await login(credentials);
//       navigate('/');
//     } catch (err) {
//       setFeedback({ message: err.message, type: 'danger' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleGoogleSuccess = async (res) => {
//     try {
//       await googleLogin(res.credential);
//       navigate('/');
//     } catch {
//       setFeedback({ message: 'Google login failed', type: 'danger' });
//     }
//   };

//   return (
//     <div className="container py-5" style={{ maxWidth: 500 }}>
//       <h1 className="mb-4 text-center">Sign In</h1>

//       <FeedbackMessage message={feedback.message} type={feedback.type} onClose={() => setFeedback({ message: '', type: 'success' })} />

//       <form onSubmit={handleSubmit} className="mb-4">
//         <div className="mb-3">
//           <input type="text" className="form-control" name="username" value={credentials.username} placeholder="Username/Email" onChange={handleChange} required />
//         </div>
//         <div className="mb-3 position-relative">
//           <input type={showPassword ? 'text' : 'password'} className="form-control" name="password" value={credentials.password} placeholder="Password" onChange={handleChange} required />
//           <span className="position-absolute top-0 end-0 p-2" style={{ cursor: 'pointer' }} onClick={() => setShowPassword(prev => !prev)}>{showPassword ? <FaEyeSlash /> : <FaEye />}</span>
//         </div>
//         <button className="btn btn-primary w-100" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
//       </form>

//       <div className="text-center my-3">or</div>

//       <div className="d-flex justify-content-center">
//         <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => setFeedback({ message: 'Google login failed', type: 'danger' })} />
//       </div>

//       <div className="text-center mt-3">
//         <Link to="/register">Don't have an account? Register</Link>
//       </div>
//     </div>
//   );
// };

// export default SignInPage;

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext.jsx';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const SignInPage = () => {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [feedback, setFeedback] = useState({ message: '', type: 'success' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => setCredentials({ ...credentials, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(credentials);
      navigate('/');
    } catch (err) {
      setFeedback({ message: err.message, type: 'danger' });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (res) => {
    try {
      await googleLogin(res.credential);
      navigate('/');
    } catch {
      setFeedback({ message: 'Google login failed', type: 'danger' });
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1470&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="card shadow-lg border-0 rounded-4 p-5" style={{ width: '100%', maxWidth: 420, backgroundColor: 'rgba(255,255,255,0.95)' }}>
        <h2 className="text-center mb-2 fw-bold" style={{ color: '#1F3C88' }}>Welcome Back</h2>
        <p className="text-center text-muted mb-4">Sign in to your professional account</p>

        <FeedbackMessage
          message={feedback.message}
          type={feedback.type}
          onClose={() => setFeedback({ message: '', type: 'success' })}
        />

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-semibold">Username or Email</label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-control rounded-pill px-4 py-2 shadow-sm border-1"
              value={credentials.username}
              onChange={handleChange}
              placeholder="Enter username or email"
              required
            />
          </div>

          <div className="mb-2 position-relative">
            <label htmlFor="password" className="form-label fw-semibold">Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              className="form-control rounded-pill px-4 py-2 pe-5 shadow-sm border-1"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
            <span
              className="position-absolute top-50 end-3 translate-middle-y"
              style={{ cursor: 'pointer', color: '#1F3C88' }}
              onClick={() => setShowPassword(prev => !prev)}
            >
              {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
            </span>
          </div>

          <div className="text-end mb-3">
            <Link to="/forgot-password" className="text-decoration-none fw-semibold" style={{ color: '#FF007F' }}>
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 rounded-pill py-2 mb-4 fw-semibold shadow-sm"
            disabled={loading}
          >
            {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="d-flex align-items-center mb-4">
          <hr className="flex-grow-1" />
          <span className="mx-2 text-muted">or</span>
          <hr className="flex-grow-1" />
        </div>

        <div className="d-flex justify-content-center mb-4">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setFeedback({ message: 'Google login failed', type: 'danger' })}
          />
        </div>

        <p className="text-center text-muted mb-0">
          Don't have an account? <Link to="/register" className="fw-semibold text-primary text-decoration-none">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
