import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/admin.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // For demo purposes, we're using admin credentials
      // In production, connect to your actual admin login API
      if (email === 'admin@cinespace.com' && password === 'admin123') {
        const adminToken = 'admin_token_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('adminToken', adminToken);
        localStorage.setItem('admin_id', '1');
        localStorage.setItem('admin_email', email);
        navigate('/admin/dashboard');
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🎬 CineSphere Admin</h1>
          <p>Admin Portal</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-login w-100" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-demo">
          <p className="text-muted">Demo Credentials:</p>
          <small>Email: <strong>admin@cinespace.com</strong></small>
          <br />
          <small>Password: <strong>admin123</strong></small>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
