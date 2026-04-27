import React, { useState, useEffect } from 'react';
import { mockApi } from '../utils/mockApi';

function Dashboard() {
  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState('');
  const [latestData, setLatestData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const data = await mockApi.getDevices();
      setDevices(data);
      if (data.length > 0) {
        setSelectedDevice(data[0].deviceId);
      }
      setLoading(false);
    };
    init();
  }, []);

  useEffect(() => {
    if (selectedDevice) {
      const fetchLatest = async () => {
        const data = await mockApi.getLatestData(selectedDevice);
        setLatestData(data);
      };
      fetchLatest();
      const interval = setInterval(fetchLatest, 10000);
      return () => clearInterval(interval);
    }
  }, [selectedDevice]);

  if (loading) return <div className="loading">Loading system data...</div>;

  const activeCount = devices.filter(d => d.isActive).length;

  return (
    <div>
      <div className="stat-grid">
        <div className="card stat-card">
          <div className="stat-label">Total Devices</div>
          <div className="stat-value">{devices.length}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Registered in system
          </div>
        </div>
        
        <div className="card stat-card">
          <div className="stat-label">Active Now</div>
          <div className="stat-value" style={{ color: 'var(--success)' }}>{activeCount}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Devices transmitting data
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-label">System Health</div>
          <div className="stat-value" style={{ color: 'var(--primary)' }}>98.2%</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Average uptime
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          <span>Quick Status View</span>
          <select 
            style={{ width: 'auto', minWidth: '200px' }}
            value={selectedDevice} 
            onChange={(e) => setSelectedDevice(e.target.value)}
          >
            {devices.map(d => (
              <option key={d.deviceId} value={d.deviceId}>
                {d.deviceId} ({d.location})
              </option>
            ))}
          </select>
        </div>

        {latestData ? (
          <div className="stat-grid" style={{ marginBottom: 0 }}>
            <div className="card" style={{ marginBottom: 0, background: '#f0f7ff', border: '1px solid #cce3ff' }}>
              <div className="stat-label">Temperature</div>
              <div className="stat-value" style={{ fontSize: '2.5rem' }}>{latestData.temperature}°C</div>
            </div>
            <div className="card" style={{ marginBottom: 0, background: '#f0fdf4', border: '1px solid #dcfce7' }}>
              <div className="stat-label">Humidity</div>
              <div className="stat-value" style={{ fontSize: '2.5rem', color: 'var(--success)' }}>{latestData.humidity}%</div>
            </div>
            <div className="card" style={{ marginBottom: 0 }}>
              <div className="stat-label">Last Reading</div>
              <div style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '12px' }}>
                {new Date(latestData.timestamp).toLocaleTimeString()}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                {new Date(latestData.timestamp).toLocaleDateString()}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No data available for this device yet.
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
