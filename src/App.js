import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import MenuManagement from './components/Menu/MenuManagement';
import Financial from './components/Financial/Financial';
import Orders from './components/Orders/Orders';
import Inventory from './components/Inventory/Inventory';
import ProtectedRoute from './components/Common/ProtectedRoute';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/menu" element={<ProtectedRoute section="menu"><MenuManagement /></ProtectedRoute>} />
            <Route path="/financial" element={<ProtectedRoute section="financial"><Financial /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute section="orders"><Orders /></ProtectedRoute>} />
            <Route path="/inventory" element={<ProtectedRoute section="inventory"><Inventory /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
