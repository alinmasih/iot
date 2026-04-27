import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { mockApi } from '../utils/mockApi';

function LiveMonitoring() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialDeviceId = queryParams.get('deviceId');

  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(initialDeviceId || '');
  const [data, setData] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDevices = async () => {
      const allDevices = await mockApi.getDevices();
      setDevices(allDevices);
      if (allDevices.length > 0 && !selectedDevice) {
        setSelectedDevice(allDevices[0].deviceId);
      }
      setLoading(false);
    };
    fetchDevices();
  }, []);

  useEffect(() => {
    if (selectedDevice) {
      const fetchData = async () => {
        setIsUpdating(true);
        const latest = await mockApi.getLatestData(selectedDevice);
        setData(latest);
        setTimeout(() => setIsUpdating(false), 500);
      };
      fetchData();
      const interval = setInterval(fetchData, 3000);
      return () => clearInterval(interval);
    }
  }, [selectedDevice]);

  if (loading) return <div>Loading monitor...</div>;

  return (
    <div>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="form-group" style={{ marginBottom: 0, width: '300px' }}>
          <label>Monitoring Device</label>
          <select 
            value={selectedDevice} 
            onChange={(e) => setSelectedDevice(e.target.value)}
          >
            {devices.map(d => (
              <option key={d.deviceId} value={d.deviceId}>{d.deviceId} - {d.location}</option>
            ))}
          </select>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            <span style={{ 
              width: '8px', 
              height: '8px', 
              background: isUpdating ? 'var(--primary)' : '#cbd5e1', 
              borderRadius: '50%',
              transition: 'background 0.3s'
            }}></span>
            {isUpdating ? 'Fetching data...' : 'Auto-refreshing every 3s'}
          </div>
        </div>
      </div>

      {!selectedDevice ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📡</div>
          <h3>Select a device to start monitoring</h3>
          <p style={{ color: 'var(--text-muted)' }}>Real-time data stream will appear here.</p>
        </div>
      ) : data ? (
        <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
          <div className={`card ${isUpdating ? 'update-pulse' : ''}`} style={{ padding: '48px', textAlign: 'center' }}>
            <div className="stat-label" style={{ fontSize: '1rem', marginBottom: '24px' }}>Current Temperature</div>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <span style={{ fontSize: '6rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '-2px' }}>
                {data.temperature}
              </span>
              <span style={{ fontSize: '2rem', fontWeight: '600', color: 'var(--text-muted)', verticalAlign: 'top', marginTop: '16px', display: 'inline-block' }}>
                °C
              </span>
            </div>
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <div className="badge badge-success">Optimal Range</div>
            </div>
          </div>

          <div className={`card ${isUpdating ? 'update-pulse' : ''}`} style={{ padding: '48px', textAlign: 'center' }}>
            <div className="stat-label" style={{ fontSize: '1rem', marginBottom: '24px' }}>Relative Humidity</div>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <span style={{ fontSize: '6rem', fontWeight: '800', color: 'var(--success)', letterSpacing: '-2px' }}>
                {data.humidity}
              </span>
              <span style={{ fontSize: '2rem', fontWeight: '600', color: 'var(--text-muted)', verticalAlign: 'top', marginTop: '16px', display: 'inline-block' }}>
                %
              </span>
            </div>
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <div className="badge badge-success">Stable</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card">Loading real-time data...</div>
      )}

      {data && (
        <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Latest packet received at: <strong>{new Date(data.timestamp).toLocaleTimeString()}</strong>
          <br />
          <span style={{ fontSize: '0.75rem' }}>Device: {data.deviceId}</span>
        </div>
      )}
    </div>
  );
}

export default LiveMonitoring;
