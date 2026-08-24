import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [member, setMember] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    // Re-hydrate state from localStorage on load
    const storedToken = localStorage.getItem('token');
    const storedMember = localStorage.getItem('member');
    if (storedToken && storedMember) {
      setToken(storedToken);
      const parsedMember = JSON.parse(storedMember);
      setMember(parsedMember);
      setRole(parsedMember.role);
    }
  }, []);

  const login = (userData, userToken) => {
    setMember(userData);
    setToken(userToken);
    setRole(userData.role);
    localStorage.setItem('token', userToken);
    localStorage.setItem('member', JSON.stringify(userData));
  };

  const logout = () => {
    setMember(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem('token');
    localStorage.removeItem('member');
  };

  return (
    <AuthContext.Provider value={{ member, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
