'use client';

import { useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

export default function ShareQr() {
  const dialog = useRef(null);
  const canvas = useRef(null);
  const [url, setUrl] = useState('');

  function openQr() {
    setUrl(new URL('/', window.location.href).href);
    dialog.current.showModal();
  }

  function downloadQr() {
    const link = document.createElement('a');
    link.href = canvas.current.toDataURL('image/png');
    link.download = 'farmers-day-qr.png';
    document.body.append(link);
    link.click();
    link.remove();
  }

  return (
    <>
      <button className="qr-button" type="button" onClick={openQr}><span className="qr-icon" aria-hidden="true">▦</span> Get QR code</button>
      <dialog className="qr-dialog" ref={dialog} aria-labelledby="qr-title">
        <form method="dialog"><button className="close-button" aria-label="Close QR code">×</button></form>
        <h2 id="qr-title">Share the form</h2>
        <p>Students can scan this QR code to open the certificate form.</p>
        {url && (
          <>
            <QRCodeCanvas ref={canvas} className="qr-image" style={{ width: 232, height: 'auto' }} value={url} size={768} marginSize={4} level="M" role="img" aria-label="QR code for the Farmers’ Day form" />
            <button className="primary-button" type="button" onClick={downloadQr}>Download QR <span aria-hidden="true">↓</span></button>
            <a className="share-url" href={url}>{url}</a>
          </>
        )}
      </dialog>
    </>
  );
}
