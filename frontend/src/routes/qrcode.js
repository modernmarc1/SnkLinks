import React, { useState } from 'react';

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function QRCode() {
    const [qrCodeLink, setQrCodeLink] = useState("");
    const [urlText, setUrlText] = useState('');
    const [userText, setUserText] = useState('');
    const [status, setStatus] = useState({ messages: [], type: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isValidUrl(urlText)) {
            setStatus({ messages: ['Please enter a valid URL.', 'Does the URL start with http:// or https:// ?'], type: 'error' });
            return;
        }
        setStatus({ messages: ['Generating QR code...'], type: 'info' });
        try {
            const response = await fetch(
                `http://127.0.0.1:3000/qrcode`,
                {
                    method: 'POST',
                    body: JSON.stringify({ urlText, userText })
                }
            );
            const data = await response.text();
            const parsedData = JSON.parse(data);
            setQrCodeLink(parsedData.qrCodeUrl)
            setStatus({ messages: [], type: '' });
        } catch (error) {
            setStatus({ messages: ['Failed to generate QR code'], type: 'error' });
        }
    }

    const downloadQRCode = (link) => {
        const a = document.createElement('a');
        a.href = link;
        a.download = 'qrcode.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    return (
        <div className="qrpage-container">
            <h1 className="qrpage-title">Generate QR Code</h1>
            <form className="qrpage-form" style={qrCodeLink ? { display: 'none' } : {}} onSubmit={handleSubmit}>
                <label className="qrpage-label" htmlFor="qr-url">URL</label>
                <input
                    id="qr-url"
                    className="qrpage-input"
                    type="text"
                    value={urlText}
                    onChange={(e) => setUrlText(e.target.value.trim())}
                    placeholder="ENTER A VALID URL"
                />
                <input
                    id="qr-user"
                    className="qrpage-input"
                    type="text"
                    value={userText}
                    onChange={(e) => setUserText(e.target.value)}
                    placeholder="EMAIL (optional)"
                />
                {status.messages.length > 0 &&  <div className={status.type === 'error' ? 'qrpage-error' : 'qrpage-status'}>{status.messages.map(text => <p key={text}>{text}</p>)}</div>}
                <button className="qrpage-btn" type="submit">GENERATE</button>
            </form>
            {qrCodeLink && (
                <div>
                    <button className='qrpage-btn' onClick={() => downloadQRCode(qrCodeLink)}>DOWNLOAD</button>
                    <img src={qrCodeLink} alt="Generated QR Code" className="qrpage-image" />
                    <button className='qrpage-btn' onClick={() => setQrCodeLink('')}>GENERATE ANOTHER</button>
                </div>
            )}
        </div>
    );
}

export default QRCode;