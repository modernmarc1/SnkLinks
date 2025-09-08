import React from 'react';
import { Link } from 'react-router-dom';
import './App.css';

function FooterNav() {
  return (
    <div>
        <footer className="footer-nav">
            <Link to="/" className="footer-nav-link">SNKLINKS</Link>
            <Link to="/chat" className="footer-nav-link">Chat</Link>
            <Link to="/qrcode" className="footer-nav-link">QR Code</Link>
        </footer>
        <div className='footer-mailing-list-container'>
            <h2>Join our mailing list</h2>
            <form>
                <input type="email" placeholder="Enter your email" />
                <button type="submit">Subscribe</button>
            </form>
        </div>
    </div>
  );
}

export default FooterNav;
