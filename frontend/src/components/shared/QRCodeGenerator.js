/**
 * QR Code Generator for Portfolio Sharing
 */

import React, { useState } from 'react';
import { QrCode, Download, X } from 'lucide-react';

const QRCodeGenerator = ({ portfolioSlug }) => {
  const [showQR, setShowQR] = useState(false);
  const url = `${window.location.origin}/portfolio/${portfolioSlug}`;
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;

  const downloadQR = () => {
    const link = document.createElement('a');
    link.href = qrApiUrl;
    link.download = 'portfolio-qr-code.png';
    link.click();
  };

  return (
    <>
      <button
        onClick={() => setShowQR(true)}
        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
      >
        <QrCode size={18} />
        <span>QR Code</span>
      </button>

      {showQR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full mx-4 animate-scale-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Portfolio QR Code</h3>
              <button
                onClick={() => setShowQR(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="bg-gray-100 p-4 rounded-lg mb-4">
              <img
                src={qrApiUrl}
                alt="Portfolio QR Code"
                className="w-full h-auto rounded"
              />
            </div>

            <p className="text-sm text-gray-600 mb-4 text-center">
              Scan this QR code to visit your portfolio
            </p>

            <button
              onClick={downloadQR}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
            >
              <Download size={18} />
              <span>Download QR Code</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default QRCodeGenerator;
