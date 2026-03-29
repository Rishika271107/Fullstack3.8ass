import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Dashboard.css';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="welcome-section">
        <h2>Welcome, {user?.name}! 👋</h2>
        <p>You are successfully logged in.</p>
      </div>

      <div className="user-info-section">
        <h3>Your Information:</h3>
        <div className="info-card">
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>ID:</strong> {user?.id}</p>
        </div>
      </div>

      <div className="token-section">
        <h3>JWT Token in localStorage:</h3>
        <div className="token-display">
          <p>The JWT token has been securely stored in localStorage.</p>
          <p>Open DevTools (F12) → Storage → localStorage to view the token.</p>
          <code className="token-code">
            Token Key: "token"
          </code>
        </div>
      </div>

      <div className="session-info">
        <h3>Session Information:</h3>
        <ul>
          <li>✅ You are authenticated</li>
          <li>✅ Your session persists after page refresh</li>
          <li>✅ Token is valid for 24 hours</li>
          <li>✅ Click logout to clear session</li>
        </ul>
      </div>
    </div>
  );
}
