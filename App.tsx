
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <WalletProvider>
      <ToastProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </HashRouter>
      </ToastProvider>
    </WalletProvider>
  );
}

export default App;
