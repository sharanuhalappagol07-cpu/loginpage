import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import './DashboardPage.css';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await authAPI.getDashboard();
      setDashboardData(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={fetchDashboardData} className="btn btn-primary">
            Retry
          </button>
        </div>
      </div>
    );
  }

  const displayUser = dashboardData?.user || user;

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h1>My Dashboard</h1>
        </div>
        <div className="nav-user">
          <span className="user-name">Welcome, {displayUser?.username}!</span>
          <button onClick={handleLogout} className="btn btn-danger btn-sm">
            Logout
          </button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="welcome-section">
          <h2>{dashboardData?.message || `Welcome, ${displayUser?.username}!`}</h2>
          <p className="role-badge">Role: {displayUser?.role}</p>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-header">
              <h3>Profile Information</h3>
            </div>
            <div className="card-body">
              <div className="info-row">
                <span className="info-label">Username:</span>
                <span className="info-value">{displayUser?.username}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Email:</span>
                <span className="info-value">{displayUser?.email}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Mobile:</span>
                <span className="info-value">{displayUser?.mobile}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Role:</span>
                <span className="info-value role-badge-small">{displayUser?.role}</span>
              </div>
              {displayUser?.createdAt && (
                <div className="info-row">
                  <span className="info-label">Member Since:</span>
                  <span className="info-value">
                    {new Date(displayUser.createdAt).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="dashboard-card">
            <div className="card-header">
              <h3>Account Status</h3>
            </div>
            <div className="card-body">
              <div className="status-item">
                <span className="status-icon">✓</span>
                <span className="status-text">Account Active</span>
              </div>
              <div className="status-item">
                <span className="status-icon">✓</span>
                <span className="status-text">Email Verified</span>
              </div>
              <div className="status-item">
                <span className="status-icon">✓</span>
                <span className="status-text">Authenticated</span>
              </div>
            </div>
          </div>

          <div className="dashboard-card full-width">
            <div className="card-header">
              <h3>System Information</h3>
            </div>
            <div className="card-body">
              <p>This is a protected dashboard page that requires authentication.</p>
              <p>Your JWT token is securely stored and used for API authorization.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
