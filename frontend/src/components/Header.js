import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <h1>🔍 AI Fault Localization Tool</h1>
          <ul className="nav-links">
            <li><Link to="/" className={isActive('/')}>Dashboard</Link></li>
            <li><Link to="/upload-code" className={isActive('/upload-code')}>Upload Code</Link></li>
            <li><Link to="/upload-testdata" className={isActive('/upload-testdata')}>Upload Test Data</Link></li>
            <li><Link to="/analysis" className={isActive('/analysis')}>Analysis</Link></li>
            <li><Link to="/reports" className={isActive('/reports')}>Reports</Link></li>
            <li>
              <span style={{ marginRight: '10px' }}>👤 {user?.username}</span>
              <button className="btn btn-secondary" onClick={onLogout}>
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;