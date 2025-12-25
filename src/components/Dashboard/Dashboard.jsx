import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const sections = [
    {
      id: 'menu',
      title: 'Menu',
      description: 'Manage menu items, categories, and promotions',
      icon: '🍽️',
      color: '#667eea',
      path: '/menu'
    },
    {
      id: 'financial',
      title: 'Financial',
      description: 'View financial reports and analytics',
      icon: '💰',
      color: '#f093fb',
      path: '/financial'
    },
    {
      id: 'orders',
      title: 'Orders',
      description: 'Track and manage customer orders',
      icon: '📦',
      color: '#4facfe',
      path: '/orders'
    },
    {
      id: 'inventory',
      title: 'Inventory',
      description: 'Monitor stock levels and supplies',
      icon: '📊',
      color: '#43e97b',
      path: '/inventory'
    }
  ];

  const handleSectionClick = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Restaurant Admin Panel</h1>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>Welcome Back!</h2>
          <p>Select a section to manage your restaurant</p>
        </div>

        <div className="sections-grid">
          {sections.map((section) => (
            <div
              key={section.id}
              className="section-card"
              onClick={() => handleSectionClick(section.path)}
              style={{ '--card-color': section.color }}
            >
              <div className="section-icon">{section.icon}</div>
              <h3 className="section-title">{section.title}</h3>
              <p className="section-description">{section.description}</p>
              <div className="section-arrow">→</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
