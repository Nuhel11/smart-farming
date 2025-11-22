import React, { useState } from 'react';
import Login from './Login';
import Home from './Home';
import Crops from './Crops';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [activeTab, setActiveTab] = useState('users'); // 'users' or 'crops'

  const handleLogin = (user) => {
    setUsername(user);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setActiveTab('users');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      {activeTab === 'users' ? (
        <Home username={username} onLogout={handleLogout} activeTab={activeTab} setActiveTab={setActiveTab} />
      ) : (
        <Crops username={username} onLogout={handleLogout} activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
    </div>
  );
}

export default App;
