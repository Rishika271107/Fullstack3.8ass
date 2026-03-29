import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Home.css';

export default function Home() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-left">
          <h1>🔐 Auth System</h1>
        </div>
        <div className="nav-right">
          {isAuthenticated ? (
            <>
              <span className="user-greeting">Welcome, {user?.name}</span>
              <Link to="/dashboard">Dashboard</Link>
              <button
                className="nav-btn logout"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <div className="home-content">
        <div className="hero">
          <h1>JWT Authentication System</h1>
          <p>A complete full-stack authentication solution with React and Node.js</p>

          <div className="features">
            <div className="feature-card">
              <h3>🔑 Secure Login</h3>
              <p>Password hashing with bcrypt and JWT tokens</p>
            </div>
            <div className="feature-card">
              <h3>💾 Session Persistence</h3>
              <p>Stay logged in even after page refresh</p>
            </div>
            <div className="feature-card">
              <h3>🛡️ Protected Routes</h3>
              <p>Dashboard access restricted to authenticated users</p>
            </div>
            <div className="feature-card">
              <h3>📝 User Registration</h3>
              <p>Create new accounts with secure password storage</p>
            </div>
          </div>

          {!isAuthenticated ? (
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
            </div>
          ) : (
            <div className="cta-buttons">
              <Link to="/dashboard" className="btn btn-primary">
                Go to Dashboard
              </Link>
            </div>
          )}
        </div>

        <div className="tech-stack">
          <h2>Tech Stack</h2>
          <div className="stack-items">
            <div className="stack-item">
              <strong>Frontend:</strong> React, React Router, Vite
            </div>
            <div className="stack-item">
              <strong>Backend:</strong> Node.js, Express, SQLite
            </div>
            <div className="stack-item">
              <strong>Security:</strong> JWT, bcrypt, CORS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
