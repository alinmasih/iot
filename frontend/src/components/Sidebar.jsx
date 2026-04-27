import React from 'react';
import { NavLink } from 'react-router-dom';

function Sidebar() {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/devices', label: 'Devices', icon: '📱' },
    { path: '/live', label: 'Live Monitoring', icon: '📡' },
    { path: '/history', label: 'History', icon: '🕒' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="logo">💠</span>
        <span>IoT Monitor</span>
      </div>
      <nav className="nav-menu">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div style={{ marginTop: 'auto', padding: '24px', fontSize: '0.75rem', color: '#64748b' }}>
        v1.0.0 (Academic Build)
      </div>
    </aside>
  );
}

export default Sidebar;
