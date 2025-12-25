import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Financial.css';

const Financial = () => {
  const navigate = useNavigate();
  const { logoutSection } = useAuth();

  const handleBack = () => {
    logoutSection('financial');
    navigate('/dashboard');
  };

  return (
    <div className="section-container">
      <header className="section-header">
        <div className="header-left">
          <button onClick={handleBack} className="back-btn">← Back</button>
          <h1>Financial</h1>
        </div>
      </header>

      <div className="section-content">
        <div className="placeholder-box">
          <div className="placeholder-icon">💰</div>
          <h2>Financial Section</h2>
          <p>This section will contain financial reports, analytics, and revenue tracking.</p>
          <div className="coming-soon">Coming Soon</div>
        </div>
      </div>
    </div>
  );
};

export default Financial;
