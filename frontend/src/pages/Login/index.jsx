
import { useState } from 'react';
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import { FiUser, FiLock } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './index.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

 const handleSubmit = async (e) => {
  e.preventDefault();

  setError('');

  try {
    const data = await login(username, password);

    if (data.user_type === 'seller') {
      navigate('/seller/dashboard', { replace: true });
    } else {
      navigate('/', { replace: true });
    }
  } catch (err) {
    setError(err.message || 'Login failed. Please try again.');
  }
};
  return (
    <main className="auth-page">
      <div className="auth-container">
        <div className="auth-image login-image">
          <div className="auth-image-content">
            <span>HOME DECOR HIVE</span>
            <h1>Make yourself at home.</h1>
            <p>Beautiful spaces begin with thoughtful choices.</p>
          </div>
        </div>

        <div className="auth-form-section">
          <div className="auth-form-container">
            <Link to="/" className="auth-logo">
              HomeDecor<span>Hive</span>
            </Link>

            <h2>Welcome Back</h2>
            <p className="auth-subtitle">
              Sign in to explore your favourite home decor.
            </p>

            {searchParams.get('registered') === 'true' && (
              <div className="auth-success">
                Account created successfully. Please log in.
              </div>
            )}

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <label htmlFor="login-username">Username</label>
              <div className="auth-input-wrapper">
                <FiUser />
                <input
                  id="login-username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <label htmlFor="login-password">Password</label>
              <div className="auth-input-wrapper">
                <FiLock />
                <input
                  id="login-password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Login'}
              </button>
            </form>

            <p className="auth-switch">
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Login;
