import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './routes/home';
import QRCode from './routes/qrcode';
import Chat from './routes/chat';
import FooterNav from './nav';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/qrcode" element={<QRCode />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
        <FooterNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
