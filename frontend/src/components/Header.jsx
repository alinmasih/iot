import React from 'react';

function Header({ title }) {
  return (
    <header className="header">
      <h1 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{title}</h1>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="badge badge-success">
          <span className="badge-dot"></span>
          System Online
        </div>
        <div style={{ width: '32px', height: '32px', background: '#e2e8f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '0.8rem' }}>
          🎓
        </div>
      </div>
    </header>
  );
}

export default Header;
