import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AddItemModal from './AddItemModal';
import EditItemModal from './EditItemModal';
import CreatePromotionModal from './CreatePromotionModal';
import './MenuManagement.css';

const MenuManagement = () => {
  const navigate = useNavigate();
  const { logoutSection } = useAuth();
  const [menuItems, setMenuItems] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPromotionModal, setShowPromotionModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  // Load menu items from localStorage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('menuItems');
    if (savedItems) {
      setMenuItems(JSON.parse(savedItems));
    } else {
      // Demo data
      const demoItems = [
        {
          id: 1,
          category: 'Appetizers',
          name: 'Spring Rolls',
          price: 8.99,
          promotions: true,
          availability: 'Available',
          description: 'Crispy vegetable spring rolls with sweet chili sauce',
          videos: []
        },
        {
          id: 2,
          category: 'Main Course',
          name: 'Grilled Chicken',
          price: 15.99,
          promotions: false,
          availability: 'Available',
          description: 'Tender grilled chicken with herbs and vegetables',
          videos: []
        }
      ];
      setMenuItems(demoItems);
      localStorage.setItem('menuItems', JSON.stringify(demoItems));
    }
  }, []);

  // Save to localStorage whenever items change
  const saveItems = (items) => {
    setMenuItems(items);
    localStorage.setItem('menuItems', JSON.stringify(items));
  };

  const handleAddItem = (newItem) => {
    const itemWithId = {
      ...newItem,
      id: Date.now()
    };
    saveItems([...menuItems, itemWithId]);
    setShowAddModal(false);
  };

  const handleEditClick = (item) => {
    setSelectedItem(item);
    setShowEditModal(true);
  };

  const handleSaveEdit = (updatedItem) => {
    const updatedItems = menuItems.map(item =>
      item.id === updatedItem.id ? updatedItem : item
    );
    saveItems(updatedItems);
    setShowEditModal(false);
    setSelectedItem(null);
  };

  const handleDeleteItem = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      const updatedItems = menuItems.filter(item => item.id !== id);
      saveItems(updatedItems);
    }
  };

  const togglePromotion = (id) => {
    const updatedItems = menuItems.map(item =>
      item.id === id ? { ...item, promotions: !item.promotions } : item
    );
    saveItems(updatedItems);
  };

  const handleBack = () => {
    logoutSection('menu');
    navigate('/dashboard');
  };

  return (
    <div className="menu-management-container">
      {/* Header */}
      <header className="menu-header">
        <div className="header-left">
          <button onClick={handleBack} className="back-btn">← Back</button>
          <h1>Menu Management</h1>
        </div>
        <div className="header-right">
          <button onClick={() => setShowAddModal(true)} className="action-btn add-btn">
            + ADD
          </button>
          <button onClick={() => setShowPromotionModal(true)} className="action-btn promotion-btn">
            Create Promotions
          </button>
        </div>
      </header>

      {/* Menu Items Table */}
      <div className="menu-content">
        <div className="table-container">
          <table className="menu-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Name</th>
                <th>Price</th>
                <th>Promotions</th>
                <th>Availability</th>
                <th>Description</th>
                <th>Videos</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.length === 0 ? (
                <tr>
                  <td colSpan="8" className="no-data">
                    No menu items found. Click ADD to create your first item.
                  </td>
                </tr>
              ) : (
                menuItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className="category-badge">{item.category}</span>
                    </td>
                    <td className="item-name">{item.name}</td>
                    <td className="item-price">${item.price.toFixed(2)}</td>
                    <td>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={item.promotions}
                          onChange={() => togglePromotion(item.id)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                      <span className="toggle-label">
                        {item.promotions ? 'ON' : 'OFF'}
                      </span>
                    </td>
                    <td>
                      <span className={`availability-badge ${item.availability.toLowerCase()}`}>
                        {item.availability}
                      </span>
                    </td>
                    <td className="description-cell">{item.description}</td>
                    <td>
                      <span className="video-count">
                        {item.videos?.length || 0} video(s)
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleEditClick(item)}
                          className="edit-btn-small"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="delete-btn-small"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddItemModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddItem}
        />
      )}

      {showEditModal && selectedItem && (
        <EditItemModal
          item={selectedItem}
          onClose={() => {
            setShowEditModal(false);
            setSelectedItem(null);
          }}
          onSave={handleSaveEdit}
        />
      )}

      {showPromotionModal && (
        <CreatePromotionModal
          onClose={() => setShowPromotionModal(false)}
        />
      )}
    </div>
  );
};

export default MenuManagement;
