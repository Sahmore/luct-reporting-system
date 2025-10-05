import React from 'react';
import Header from '../Header/Header';
import Sidebar from '../Sidebar/Sidebar';
import './Layout.css';
import Footer from '../Footer/Footer';

const Layout = ({ user, onLogout, children }) => {
  return (
    <div className="layout">
      <Header user={user} onLogout={onLogout} />
      <div className="layout-body">
        <Sidebar user={user} />
        <main className="layout-content">
          {children}
        </main>
        
      </div>
      
    </div>
  );
};

export default Layout;