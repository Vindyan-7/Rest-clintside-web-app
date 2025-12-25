// Utility functions for localStorage management

export const storage = {
  // Menu Items
  getMenuItems: () => {
    const items = localStorage.getItem('menuItems');
    return items ? JSON.parse(items) : [];
  },

  setMenuItems: (items) => {
    localStorage.setItem('menuItems', JSON.stringify(items));
  },

  // Promotions
  getPromotions: () => {
    const promotions = localStorage.getItem('promotions');
    return promotions ? JSON.parse(promotions) : [];
  },

  addPromotion: (promotion) => {
    const promotions = storage.getPromotions();
    const newPromotion = {
      ...promotion,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    promotions.push(newPromotion);
    localStorage.setItem('promotions', JSON.stringify(promotions));
    return newPromotion;
  },

  // Authentication
  getAuth: () => {
    return {
      mainAuth: localStorage.getItem('mainAuth') === 'true',
      sectionAuth: JSON.parse(localStorage.getItem('sectionAuth') || '{}')
    };
  },

  clearAuth: () => {
    localStorage.removeItem('mainAuth');
    localStorage.removeItem('sectionAuth');
  },

  // Clear all data
  clearAll: () => {
    localStorage.clear();
  }
};

export default storage;
