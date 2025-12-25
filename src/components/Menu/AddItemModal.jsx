import React, { useState } from 'react';
import './MenuManagement.css';

const AddItemModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    category: '',
    name: '',
    price: '',
    promotions: false,
    availability: 'Available',
    description: '',
    videos: []
  });

  const categories = [
    'Appetizers',
    'Main Course',
    'Desserts',
    'Beverages',
    'Salads',
    'Soups',
    'Sides'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleVideoUpload = (e) => {
    const files = Array.from(e.target.files);
    const videoNames = files.map(file => file.name);
    setFormData({
      ...formData,
      videos: [...formData.videos, ...videoNames]
    });
  };

  const removeVideo = (index) => {
    const newVideos = formData.videos.filter((_, i) => i !== index);
    setFormData({ ...formData, videos: newVideos });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.category || !formData.name || !formData.price) {
      alert('Please fill in all required fields');
      return;
    }

    const newItem = {
      ...formData,
      price: parseFloat(formData.price)
    };

    onAdd(newItem);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Menu Item</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row">
            <div className="form-group">
              <label>Category <span className="required">*</span></label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Item Name <span className="required">*</span></label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter item name"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price ($) <span className="required">*</span></label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Availability</label>
              <select
                name="availability"
                value={formData.availability}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                name="promotions"
                checked={formData.promotions}
                onChange={handleChange}
                style={{ width: 'auto', marginRight: '8px' }}
              />
              Enable Promotions
            </label>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter item description"
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Videos</label>
            <input
              type="file"
              accept="video/*"
              multiple
              onChange={handleVideoUpload}
              className="file-input"
            />
            {formData.videos.length > 0 && (
              <div className="video-list">
                {formData.videos.map((video, index) => (
                  <div key={index} className="video-item">
                    <span>📹 {video}</span>
                    <button
                      type="button"
                      onClick={() => removeVideo(index)}
                      className="remove-video-btn"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemModal;
