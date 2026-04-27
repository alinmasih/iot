# IoT Temperature and Humidity Monitoring System

A complete end-to-end IoT system featuring an ESP32 with DHT11 sensor, a Node.js/Express backend, and a React frontend.

## Project Structure
- `backend/`: Node.js Express server.
- `frontend/`: React + Vite dashboard.
- `firmware/`: Arduino IDE code for ESP32.

---

## 1. Backend Setup (Local)
1. Navigate to the `backend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`.

## 2. Frontend Setup (Local)
1. Navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update `API_BASE_URL` in `src/components/*.jsx` if your backend is running on a different address.
4. Start the development server:
   ```bash
   npm run dev
   ```
   The dashboard will be available at `http://localhost:5173`.

## 3. ESP32 Firmware Setup
1. Open `firmware/esp32_monitoring/esp32_monitoring.ino` in Arduino IDE.
2. Install the following libraries via Library Manager:
   - **DHT sensor library** (by Adafruit)
   - **Adafruit Unified Sensor** (by Adafruit)
3. Update the `ssid`, `password`, and `serverUrl` in the code.
   - For `serverUrl`, use your computer's local IP address (e.g., `http://192.168.1.10:5000/api/data`).
4. Select **ESP32 Dev Module** as the board.
5. Upload the code to your ESP32.

---

## Deployment to Render (Backend)
1. Create a new Web Service on [Render](https://render.com/).
2. Connect your GitHub repository.
3. Set **Root Directory** to `backend`.
4. Set **Build Command** to `npm install`.
5. Set **Start Command** to `node index.js`.
6. Once deployed, update your ESP32 `serverUrl` and Frontend `API_BASE_URL` with the provided Render URL (e.g., `https://your-app.onrender.com/api`).

---

## API Documentation

### `POST /api/data`
- **Description**: Send sensor data from device.
- **Body**: `{ "deviceId": "ID", "temperature": float, "humidity": float }`

### `GET /api/devices`
- **Description**: Get list of all registered devices and their status.

### `GET /api/latest/:deviceId`
- **Description**: Get the latest reading for a specific device.

### `GET /api/history/:deviceId`
- **Description**: Get historical readings for a specific device.
