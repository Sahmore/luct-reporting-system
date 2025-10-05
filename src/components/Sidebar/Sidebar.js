// src/components/Sidebar/Sidebar.js
import React from 'react';
import { Nav } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const Sidebar = ({ user }) => {
  const getMenuItems = () => {
    const items = [
      { path: '/dashboard', icon: '📊', label: 'Dashboard' },
      { path: '/classes', icon: '🏫', label: 'Classes' },
      { path: '/reports', icon: '📋', label: 'Reports' },
      { path: '/courses', icon: '📚', label: 'Courses' },
    ];

    if (user.role === 'program_leader' || user.role === 'admin') {
      items.push({ path: '/users', icon: '👥', label: 'Users' });
    }

    return items;
  };

  return (
    <div className="sidebar bg-light border-end" style={{ width: '250px', minHeight: 'calc(100vh - 56px)' }}>
      <div className="sidebar-header p-3 border-bottom">
        <h6 className="mb-0 text-muted">MAIN NAVIGATION</h6>
      </div>
      <Nav className="flex-column p-2">
        {getMenuItems().map((item, index) => (
          <LinkContainer key={index} to={item.path}>
            <Nav.Link className="sidebar-link rounded mb-1">
              <span className="me-3">{item.icon}</span>
              {item.label}
            </Nav.Link>
          </LinkContainer>
        ))}
      </Nav>
    </div>
  );
};

export default Sidebar;