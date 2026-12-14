
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './index.css';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    user_type: 'customer',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      await register(
        formData.username,
        formData.email,
        formData.password,
        formData.user_type
      );

      navigate('/login?registered=true');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        <div className="auth-image register-image">
          <div className="auth-image-content">
            <span>HOME DECOR HIVE</span>
            <h1>Create a space you love.</h1>
            <p>Discover furniture and details that make a house feel like home.</p>
          </div>
        </div>

        <div className="auth-form-section">
          <div className="auth-form-container">
            <Link to="/" className="auth-logo">
              HomeDecor<span>Hive</span>
            </Link>

            <h2>Create Account</h2>
            <p className="auth-subtitle">
              Join us and discover your home decor style.
            </p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit}>
              <label htmlFor="register-username">Username</label>
              <div className="auth-input-wrapper">
                <FiUser />
                <input
                  id="register-username"
                  type="text"
                  name="username"
                  placeholder="Choose a username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <label htmlFor="register-email">Email Address</label>
              <div className="auth-input-wrapper">
                <FiMail />
                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <label htmlFor="register-password">Password</label>
              <div className="auth-input-wrapper">
                <FiLock />
                <input
                  id="register-password"
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                />
              </div>

              <label htmlFor="confirm-password">Confirm Password</label>
              <div className="auth-input-wrapper">
                <FiLock />
                <input
                  id="confirm-password"
                  type="password"
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  minLength={8}
                  required
                />
              </div>

              <label htmlFor="register-user-type">Register As</label>
              <select
                id="register-user-type"
                className="auth-role-select"
                name="user_type"
                value={formData.user_type}
                onChange={handleChange}
                required
              >
                <option value="customer">Customer - Shop Furniture</option>
                <option value="seller">Seller - Sell Furniture</option>
              </select>

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Register;
