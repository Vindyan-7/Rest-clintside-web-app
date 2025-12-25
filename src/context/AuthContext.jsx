import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sectionAuth, setSectionAuth] = useState({
    menu: false,
    financial: false,
    orders: false,
    inventory: false
  });

  useEffect(() => {
    const mainAuth = localStorage.getItem('mainAuth');
    const sections = localStorage.getItem('sectionAuth');
    
    if (mainAuth === 'true') {
      setIsAuthenticated(true);
    }
    
    if (sections) {
      setSectionAuth(JSON.parse(sections));
    }
  }, []);

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem('mainAuth', 'true');
  };

  const logout = () => {
    setIsAuthenticated(false);
    setSectionAuth({
      menu: false,
      financial: false,
      orders: false,
      inventory: false
    });
    localStorage.removeItem('mainAuth');
    localStorage.removeItem('sectionAuth');
  };

  const loginSection = (section) => {
    const newSectionAuth = { ...sectionAuth, [section]: true };
    setSectionAuth(newSectionAuth);
    localStorage.setItem('sectionAuth', JSON.stringify(newSectionAuth));
  };

  const logoutSection = (section) => {
    const newSectionAuth = { ...sectionAuth, [section]: false };
    setSectionAuth(newSectionAuth);
    localStorage.setItem('sectionAuth', JSON.stringify(newSectionAuth));
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        sectionAuth,
        login,
        logout,
        loginSection,
        logoutSection
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;