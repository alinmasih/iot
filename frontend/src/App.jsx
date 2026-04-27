import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Devices from './components/Devices';
import LiveMonitoring from './components/LiveMonitoring';
import History from './components/History';

function App() {
  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            <Layout title="System Overview">
              <Dashboard />
            </Layout>
          } 
        />
        <Route 
          path="/devices" 
          element={
            <Layout title="Device Management">
              <Devices />
            </Layout>
          } 
        />
        <Route 
          path="/live" 
          element={
            <Layout title="Real-time Monitoring">
              <LiveMonitoring />
            </Layout>
          } 
        />
        <Route 
          path="/history" 
          element={
            <Layout title="Historical Data">
              <History />
            </Layout>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
