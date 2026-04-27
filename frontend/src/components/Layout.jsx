import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

function Layout({ children, title }) {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header title={title} />
        <main className="content-area">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
