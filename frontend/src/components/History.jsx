import React, { useState, useEffect } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { mockApi } from '../utils/mockApi';

function History() {
  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDevices = async () => {
      const allDevices = await mockApi.getDevices();
      setDevices(allDevices);
      if (allDevices.length > 0) {
        setSelectedDevice(allDevices[0].deviceId);
      }
      setLoading(false);
    };
    fetchDevices();
  }, []);

  useEffect(() => {
    if (selectedDevice) {
      const fetchHistory = async () => {
        const data = await mockApi.getHistory(selectedDevice);
        setHistory(data);
      };
      fetchHistory();
    }
  }, [selectedDevice]);

  if (loading) return <div>Loading history...</div>;

  const chartData = history.map(item => ({
    ...item,
    time: new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    temperature: parseFloat(item.temperature),
    humidity: parseFloat(item.humidity)
  }));

  return (
    <div>
      <div className="card">
        <div className="card-title">Historical Trends</div>
        <div className="form-group" style={{ width: '300px' }}>
          <label>Select Device</label>
          <select 
            value={selectedDevice} 
            onChange={(e) => setSelectedDevice(e.target.value)}
          >
            {devices.map(d => (
              <option key={d.deviceId} value={d.deviceId}>{d.deviceId} - {d.location}</option>
            ))}
          </select>
        </div>

        <div style={{ height: '350px', width: '100%', marginTop: '32px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12 }} 
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12 }} 
              />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" height={36}/>
              <Line 
                type="monotone" 
                dataKey="temperature" 
                name="Temperature (°C)"
                stroke="var(--primary)" 
                strokeWidth={3} 
                dot={{ r: 4, fill: 'var(--primary)', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="humidity" 
                name="Humidity (%)"
                stroke="var(--success)" 
                strokeWidth={3} 
                dot={{ r: 4, fill: 'var(--success)', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="card-title" style={{ padding: '24px 24px 0 24px' }}>Data Logs (Last 24 Hours)</div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Temperature</th>
                <th>Humidity</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '48px' }}>No records found.</td>
                </tr>
              ) : (
                [...history].reverse().map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ color: 'var(--text-muted)' }}>{new Date(item.timestamp).toLocaleString()}</td>
                    <td style={{ fontWeight: '600', color: 'var(--primary)' }}>{item.temperature}°C</td>
                    <td style={{ fontWeight: '600', color: 'var(--success)' }}>{item.humidity}%</td>
                    <td>
                      <span className="badge badge-success">
                        <span className="badge-dot"></span>
                        Valid
                      </span>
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

export default History;
