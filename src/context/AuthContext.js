import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('eduflow_user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('eduflow_users') || '[]');
    const exists = users.find(u => u.email === email);
    if (exists) return 'Пользователь с таким email уже существует';

    const newUser = { id: Date.now(), name, email, password };
    localStorage.setItem('eduflow_users', JSON.stringify([...users, newUser]));

    const sessionUser = { id: newUser.id, name, email };
    localStorage.setItem('eduflow_user', JSON.stringify(sessionUser));
    setUser(sessionUser);
    return null;
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('eduflow_users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return 'Неверный email или пароль';

    const sessionUser = { id: found.id, name: found.name, email: found.email };
    localStorage.setItem('eduflow_user', JSON.stringify(sessionUser));
    setUser(sessionUser);
    return null;
  };

  const logout = () => {
    localStorage.removeItem('eduflow_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
