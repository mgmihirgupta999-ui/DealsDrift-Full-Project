import React, { createContext, useContext } from 'react';

const AuthContext = createContext();
export function useAuth() { return useContext(AuthContext); }

export function AuthProvider({ children }) {
  const login = async ({ email, password }) => {
    if (email === 'demo@dealsdrift.com' && password === 'demo123') {
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  return <AuthContext.Provider value={{ login }}>{children}</AuthContext.Provider>;
}