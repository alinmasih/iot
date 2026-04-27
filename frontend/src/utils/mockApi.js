const MOCK_DEVICES = [
  { deviceId: 'ESP32-ROOM-01', location: 'Living Room', isActive: true, lastUpdate: new Date().toISOString() },
  { deviceId: 'ESP32-ROOM-02', location: 'Bedroom', isActive: true, lastUpdate: new Date().toISOString() },
  { deviceId: 'ESP32-LAB-01', location: 'Server Room', isActive: false, lastUpdate: new Date(Date.now() - 3600000).toISOString() },
];

const MOCK_HISTORY = Array.from({ length: 24 }, (_, i) => ({
  timestamp: new Date(Date.now() - (23 - i) * 3600000).toISOString(),
  temperature: (22 + Math.random() * 5).toFixed(1),
  humidity: (45 + Math.random() * 10).toFixed(1),
}));

export const mockApi = {
  getDevices: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...MOCK_DEVICES];
  },
  getLatestData: async (deviceId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      deviceId,
      temperature: (23 + Math.random() * 4).toFixed(1),
      humidity: (48 + Math.random() * 8).toFixed(1),
      timestamp: new Date().toISOString(),
    };
  },
  getHistory: async (deviceId) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [...MOCK_HISTORY];
  },
  addDevice: async (device) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const newDevice = { ...device, isActive: true, lastUpdate: new Date().toISOString() };
    MOCK_DEVICES.push(newDevice);
    return newDevice;
  },
  removeDevice: async (deviceId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = MOCK_DEVICES.findIndex(d => d.deviceId === deviceId);
    if (index !== -1) {
      MOCK_DEVICES.splice(index, 1);
      return true;
    }
    return false;
  }
};
