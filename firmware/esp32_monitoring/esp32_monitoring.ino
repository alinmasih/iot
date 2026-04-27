/*
  IoT Temperature and Humidity Monitoring System - ESP32 Firmware
  
  Required Libraries (Install via Arduino Library Manager):
  - DHT sensor library by Adafruit
  - Adafruit Unified Sensor by Adafruit
*/

#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>

// --- CONFIGURATION ---
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// Backend URL (Use local IP for testing or Render URL for production)
// Example Local: "http://192.168.1.10:5000/api/data"
// Example Render: "https://your-app-name.onrender.com/api/data"
const char* serverUrl = "https://iot-backend-nd7y.onrender.com";

// Device Unique ID
const String deviceId = "ESP32_DEV_01";

// DHT Sensor Config
#define DHTPIN 4       // Digital pin connected to the DHT sensor (GPIO4)
#define DHTTYPE DHT11  // DHT 11
DHT dht(DHTPIN, DHTTYPE);

// Interval
unsigned long lastTime = 0;
unsigned long timerDelay = 5000; // 5 seconds

void setup() {
  Serial.begin(115200);
  
  dht.begin();

  // Connect to WiFi
  WiFi.begin(ssid, password);
  Serial.println("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("");
  Serial.print("Connected to WiFi network with IP Address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // Send an HTTP POST request every timerDelay milliseconds
  if ((millis() - lastTime) > timerDelay) {
    // Check WiFi connection status
    if (WiFi.status() == WL_CONNECTED) {
      HTTPClient http;

      // Your Domain name with URL path or IP address with path
      http.begin(serverUrl);

      // Specify content-type header
      http.addHeader("Content-Type", "application/json");

      // Read sensor data
      float h = dht.readHumidity();
      float t = dht.readTemperature();

      // Check if any reads failed and exit early (to try again).
      if (isnan(h) || isnan(t)) {
        Serial.println("Failed to read from DHT sensor!");
        return;
      }

      // Prepare JSON payload
      String httpRequestData = "{\"deviceId\":\"" + deviceId + "\",\"temperature\":" + String(t) + ",\"humidity\":" + String(h) + "}";
      
      Serial.print("Sending Data: ");
      Serial.println(httpRequestData);

      // Send HTTP POST request
      int httpResponseCode = http.POST(httpRequestData);

      if (httpResponseCode > 0) {
        Serial.print("HTTP Response code: ");
        Serial.println(httpResponseCode);
        String payload = http.getString();
        Serial.println(payload);
      } else {
        Serial.print("Error code: ");
        Serial.println(httpResponseCode);
      }
      
      // Free resources
      http.end();
    } else {
      Serial.println("WiFi Disconnected");
    }
    lastTime = millis();
  }
}
