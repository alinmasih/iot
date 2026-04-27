import React, { useState, useEffect } from 'react';
import { mockApi } from '../utils/mockApi';

function Devices() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newDevice, setNewDevice] = useState({ deviceId: '', location: '' });
  const [message, setMessage] = useState(null);

  const fetchDevices = async () => {
    const data = await mockApi.getDevices();
    setDevices(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const handleAddDevice = async (e) => {
    e.preventDefault();
    if (!newDevice.deviceId) return;

    try {
      await mockApi.addDevice(newDevice);
      setMessage({ type: 'success', text: `Device ${newDevice.deviceId} added successfully!` });
      setNewDevice({ deviceId: '', location: '' });
      fetchDevices();
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to add device.' });
    }
  };

  const handleDeleteDevice = async (deviceId) => {
    if (window.confirm(`Are you sure you want to remove device ${deviceId}?`)) {
      try {
        await mockApi.removeDevice(deviceId);
        setMessage({ type: 'success', text: `Device ${deviceId} removed successfully.` });
        fetchDevices();
        setTimeout(() => setMessage(null), 3000);
      } catch (err) {
        setMessage({ type: 'error', text: 'Failed to remove device.' });
      }
    }
  };

  if (loading) return <div>Loading devices...</div>;

  return (
    <div>
      <div className="card">
        <div className="card-title">Add New Device</div>
        <form onSubmit={handleAddDevice} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '16px', alignItems: 'end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Device ID</label>
            <input 
              type="text" 
              placeholder="e.g. ESP32-001" 
              value={newDevice.deviceId}
              onChange={(e) => setNewDevice({ ...newDevice, deviceId: e.target.value })}
              required
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label>Location / Description</label>
            <input 
              type="text" 
              placeholder="e.g. Laboratory A" 
              value={newDevice.location}
              onChange={(e) => setNewDevice({ ...newDevice, location: e.target.value })}
            />
          </div>
          <button type="submit" style={{ height: '42px' }}>Add Device</button>
        </form>
        {message && (
          <div style={{ 
            marginTop: '16px', 
            padding: '12px', 
            borderRadius: 'var(--radius-sm)', 
            backgroundColor: message.type === 'success' ? '#ecfdf5' : '#fef2f2',
            color: message.type === 'success' ? '#065f46' : '#991b1b',
            fontSize: '0.875rem',
            fontWeight: '500'
          }}>
            {message.text}
          </div>
        )}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="card-title" style={{ padding: '24px 24px 0 24px' }}>Registered Devices</div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Device ID</th>
                <th>Location</th>
                <th>Status</th>
                <th>Last Seen</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {devices.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>
                    No devices registered in the system yet.
                  </td>
                </tr>
              ) : (
                devices.map(device => (
                  <tr key={device.deviceId}>
                    <td style={{ fontWeight: '600' }}>{device.deviceId}</td>
                    <td>{device.location || 'N/A'}</td>
                    <td>
                      <span className={`badge ${device.isActive ? 'badge-success' : 'badge-danger'}`}>
                        <span className="badge-dot"></span>
                        {device.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>
                      {device.lastUpdate ? new Date(device.lastUpdate).toLocaleString() : 'Never'}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                          className="secondary" 
                          onClick={() => window.location.href=`/live?deviceId=${device.deviceId}`}
                          style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                        >
                          View Live
                        </button>
                        <button 
                          onClick={() => handleDeleteDevice(device.deviceId)}
                          style={{ 
                            padding: '6px 12px', 
                            fontSize: '0.75rem', 
                            backgroundColor: 'transparent', 
                            color: 'var(--danger)',
                            border: '1px solid var(--danger)'
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Devices;
