import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../Financial/Financial.css';

const Orders = () => {
  const navigate = useNavigate();
  const { logoutSection } = useAuth();

  const handleBack = () => {
    logoutSection('orders');
    navigate('/dashboard');
  };

  return (
    <div className="section-container">
      <header className="section-header">
        <div className="header-left">
          <button onClick={handleBack} className="back-btn">← Back</button>
          <h1>Orders</h1>
        </div>
      </header>

      <div className="section-content">
        <div className="placeholder-box">
          <div className="placeholder-icon">📦</div>
          <h2>Orders Section</h2>
          <p>This section will contain order management, tracking, and history.</p>
          <div className="coming-soon">Coming Soon</div>
        </div>
      </div>
    </div>
  );
};

export default Orders;
