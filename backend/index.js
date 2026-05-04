const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory data storage
// Format: { deviceId: { latest: { temp, hum, timestamp }, history: [ { temp, hum, timestamp }, ... ] } }
let deviceData = {};

// Root route
app.get('/', (req, res) => {
    res.send('IoT Monitoring Backend is running...');
});

// 1. Receive sensor data from ESP32
app.post('/api/data', (req, res) => {
    const { deviceId, temperature, humidity } = req.body;

    if (!deviceId || temperature === undefined || humidity === undefined) {
        return res.status(400).json({ error: 'Missing required fields: deviceId, temperature, humidity' });
    }

    const timestamp = new Date().toISOString();
    const reading = { temperature, humidity, timestamp };

    // Initialize device if not exists
    if (!deviceData[deviceId]) {
        deviceData[deviceId] = {
            latest: null,
            history: []
        };
    }

    // Update latest and history
    deviceData[deviceId].latest = reading;
    deviceData[deviceId].history.push(reading);

    // Keep only last 100 readings in memory to avoid memory bloat
    if (deviceData[deviceId].history.length > 100) {
        deviceData[deviceId].history.shift();
    }

    console.log(`[${timestamp}] Data received from ${deviceId}: Temp ${temperature}°C, Hum ${humidity}%`);
    res.status(200).json({ message: 'Data received successfully', reading });
});

// 2. Get list of all active device IDs
app.get('/api/devices', (req, res) => {
    const devices = Object.keys(deviceData).map(id => {
        const latest = deviceData[id].latest;
        const lastUpdate = latest ? new Date(latest.timestamp) : null;
        const now = new Date();
        
        // Active if received data in the last 15 seconds
        const isActive = lastUpdate && (now - lastUpdate < 15000);

        return {
            deviceId: id,
            isActive: isActive,
            lastUpdate: latest ? latest.timestamp : null
        };
    });
    res.json(devices);
});

// 3. Register a new device manually
app.post('/api/devices', (req, res) => {
    const { deviceId } = req.body;
    if (!deviceId) return res.status(400).json({ error: 'DeviceId is required' });

    if (!deviceData[deviceId]) {
        deviceData[deviceId] = {
            latest: null,
            history: []
        };
        console.log(`Device registered: ${deviceId}`);
    }
    res.status(201).json({ message: 'Device registered successfully', deviceId });
});

// 4. Delete a device
app.delete('/api/devices/:deviceId', (req, res) => {
    const { deviceId } = req.params;
    if (deviceData[deviceId]) {
        delete deviceData[deviceId];
        console.log(`Device removed: ${deviceId}`);
        return res.json({ message: 'Device removed successfully' });
    }
    res.status(404).json({ error: 'Device not found' });
});

// 5. Get latest data for a specific device
app.get('/api/latest/:deviceId', (req, res) => {
    const { deviceId } = req.params;
    const data = deviceData[deviceId];

    if (!data || !data.latest) {
        return res.status(404).json({ error: 'Device not found or no data available' });
    }

    res.json(data.latest);
});

// 6. Get in-memory history for a device
app.get('/api/history/:deviceId', (req, res) => {
    const { deviceId } = req.params;
    const data = deviceData[deviceId];

    if (!data) {
        return res.status(404).json({ error: 'Device not found' });
    }

    res.json(data.history);
});


// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
