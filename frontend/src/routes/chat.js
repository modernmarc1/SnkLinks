import React from 'react';
import { Link } from 'react-router-dom';

function Chat() {
  return (
    <div>
      <h1>Start a chat</h1>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/qrcode">Generate QR Code</Link>
          </li>
          <li>
            <Link to="/chat">Start Chat</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Chat;