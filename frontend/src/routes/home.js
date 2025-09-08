import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="homepage-container">
      <h1 className="homepage-title">SnkLinks</h1>
      <nav className="homepage-nav">
        <Link to="/qrcode" className="homepage-link-btn">Generate QR Code</Link>
        <Link to="/chat" className="homepage-link-btn">Chat</Link>
      </nav>
    </div>
  );
}

export default Home;