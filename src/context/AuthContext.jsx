import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('users');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const login = (email, password) => {
    const foundUser = users.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      return { success: true };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const signup = (name, email, password) => {
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'User already exists' };
    }
    const newUser = { id: Date.now(), name, email, password, watchlist: [] };
    setUsers([...users, newUser]);
    setUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  const updateWatchlist = (movie) => {
    if (!user) return;
    
    const isWatchlisted = user.watchlist.some(m => m.id === movie.id);
    let newWatchlist;
    
    if (isWatchlisted) {
      newWatchlist = user.watchlist.filter(m => m.id !== movie.id);
    } else {
      newWatchlist = [...user.watchlist, movie];
    }

    const updatedUser = { ...user, watchlist: newWatchlist };
    setUser(updatedUser);
    
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateWatchlist }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
