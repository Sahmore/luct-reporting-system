import React from 'react';
import './Header.css';

const Header = ({ user, onLogout }) => {
  const handleLogoutClick = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      onLogout();
    }
  };

  const getRoleDisplayName = (role) => {
    const roleNames = {
      student: 'Student',
      lecturer: 'Lecturer',
      principal_lecturer: 'Principal Lecturer',
      program_leader: 'Program Leader',
      admin: 'Administrator'
    };
    return roleNames[role] || role;
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1>LUCT Reporting System</h1>
        <div className="header-subtitle">
          Faculty of Information Communication Technology
        </div>
      </div>
      
      <div className="header-right">
        <div className="user-info">
          <div className="user-welcome">
            Welcome, <span className="username">{user?.username}</span>
          </div>
          <div className="user-role">
            {getRoleDisplayName(user?.role)}
          </div>
        </div>
        
        <div className="header-actions">
          <button 
            onClick={handleLogoutClick} 
            className="logout-btn"
            title="Logout from system"
          >
            <span className="logout-icon">🚪</span>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;