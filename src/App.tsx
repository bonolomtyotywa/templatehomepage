import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

interface User {
  username: string;
  role: string;
}

function App() {
  const [currentView, setCurrentView] = useState<'login' | 'register' | 'dashboard'>('login');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const loggedInUser = localStorage.getItem('currentUser');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
      setCurrentView('dashboard');
    }
  }, []);

  const handleRegister = (username: string, password: string, role: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const newUser = { username, password, role };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    setUser({ username, role });
    localStorage.setItem('currentUser', JSON.stringify({ username, role }));
    setCurrentView('dashboard');
  };

  const handleLogin = (username: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u: any) => u.username === username && u.password === password);
    if (foundUser) {
      setUser({ username: foundUser.username, role: foundUser.role });
      localStorage.setItem('currentUser', JSON.stringify({ username: foundUser.username, role: foundUser.role }));
      setCurrentView('dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    setCurrentView('login');
  };

  const switchToRegister = () => setCurrentView('register');
  const switchToLogin = () => setCurrentView('login');

  if (currentView === 'register') {
    return <Register onRegister={handleRegister} onSwitchToLogin={switchToLogin} />;
  }

  if (currentView === 'dashboard' && user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return <Login onLogin={handleLogin} onSwitchToRegister={switchToRegister} />;
}

export default App;