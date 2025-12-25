import React, { useState } from 'react';
import './MenuManagement.css';

const CreatePromotionModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    image: null,
    imagePreview: null,
    caption: '',
    description: ''
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: file,
        imagePreview: URL.createObjectURL(file)
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.image || !formData.caption) {
      alert('Please upload an image and provide a caption');
      return;
    }

    // Here you would typically send the data to your backend
    console.log('Promotion Data:', formData);
    
    alert('Promotion created successfully!');
    onClose();
  };

  const removeImage = () => {
    if (formData.imagePreview) {
      URL.revokeObjectURL(formData.imagePreview);
    }
    setFormData({
      ...formData,
      image: null,
      imagePreview: null
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content promotion-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create Promotion</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Upload Image <span className="required">*</span></label>
            <div className="image-upload-area">
              {!formData.imagePreview ? (
                <label className="upload-placeholder">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                    required
                  />
                  <div className="upload-icon">📷</div>
                  <p>Click to upload promotion image</p>
                  <span className="upload-hint">PNG, JPG up to 10MB</span>
                </label>
              ) : (
                <div className="image-preview">
                  <img src={formData.imagePreview} alt="Preview" />
                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={removeImage}
                  >
                    × Remove
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Caption <span className="required">*</span></label>
            <input
              type="text"
              name="caption"
              value={formData.caption}
              onChange={handleChange}
              placeholder="Enter promotion caption (e.g., 50% OFF Weekend Special)"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter detailed description of the promotion"
              rows="4"
            />
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Submit Promotion
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePromotionModal;
