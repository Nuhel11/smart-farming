import React, { useState, useEffect } from 'react';
import './Home.css';

function Home({ username, onLogout, activeTab, setActiveTab }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('http://localhost:5000/api/users/all');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.statusText}`);
      }
      
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message || 'Failed to load users. Please try again.');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="header-content">
          <h1>Farming AP</h1>
          <div className="header-actions">
            <div className="navigation-tabs">
              <button
                className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                Users
              </button>
              <button
                className={`tab-button ${activeTab === 'crops' ? 'active' : ''}`}
                onClick={() => setActiveTab('crops')}
              >
                Crops
              </button>
            </div>
            <button onClick={onLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="home-main">
        <div className="users-section">
          <div className="section-header">
            <h2>Users List</h2>
            <button onClick={fetchUsers} className="refresh-button" disabled={loading}>
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>

          {loading && (
            <div className="loading-message">Loading users...</div>
          )}

          {error && (
            <div className="error-message">
              {error}
              <button onClick={fetchUsers} className="retry-button">Retry</button>
            </div>
          )}

          {!loading && !error && (
            <>
              {users.length === 0 ? (
                <div className="empty-message">No users found.</div>
              ) : (
                <div className="table-container">
                  <table className="users-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user._id}>
                          <td>{user._id || 'N/A'}</td>
                          <td>{user.name || 'N/A'}</td>
                          <td>{user.email || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Home;

