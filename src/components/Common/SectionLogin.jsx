import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../Auth/Login.css';

const SectionLogin = ({ section }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginSection } = useAuth();
  const navigate = useNavigate();

  const sectionTitles = {
    menu: 'Menu Management',
    financial: 'Financial',
    orders: 'Orders',
    inventory: 'Inventory'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Demo credentials - replace with actual authentication
    if (username === section && password === section + '123') {
      loginSection(section);
    } else {
      setError('Invalid credentials for this section');
    }
  };

  const handleBack = () => {
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">{sectionTitles[section]}</h1>
        <p className="login-subtitle">Section Authentication Required</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="button" onClick={handleBack} className="login-button" style={{ background: '#718096', flex: 1 }}>
              Back
            </button>
            <button type="submit" className="login-button" style={{ flex: 1 }}>
              Access Section
            </button>
          </div>

          <div className="demo-credentials">
            <p>Demo Credentials for {sectionTitles[section]}:</p>
            <p>Username: <strong>{section}</strong></p>
            <p>Password: <strong>{section}123</strong></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SectionLogin;
