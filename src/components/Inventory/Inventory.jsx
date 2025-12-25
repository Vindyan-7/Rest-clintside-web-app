import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../Financial/Financial.css';

const Inventory = () => {
  const navigate = useNavigate();
  const { logoutSection } = useAuth();

  const handleBack = () => {
    logoutSection('inventory');
    navigate('/dashboard');
  };

  return (
    <div className="section-container">
      <header className="section-header">
        <div className="header-left">
          <button onClick={handleBack} className="back-btn">← Back</button>
          <h1>Inventory</h1>
        </div>
      </header>

      <div className="section-content">
        <div className="placeholder-box">
          <div className="placeholder-icon">📊</div>
          <h2>Inventory Section</h2>
          <p>This section will contain stock management, supplies, and inventory tracking.</p>
          <div className="coming-soon">Coming Soon</div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
