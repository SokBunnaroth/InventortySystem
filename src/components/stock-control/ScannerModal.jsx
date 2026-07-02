import React, { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { X } from "lucide-react";

export default function ScannerModal({ onScan, onClose }) {
  const scannerRef = useRef(null);
  const containerId = "barcode-scanner-region";

  useEffect(() => {
    const scanner = new Html5Qrcode(containerId);
    scannerRef.current = scanner;

    scanner
      .start(
        { facingMode: "environment" }, // use back camera on phones
        { fps: 10, qrbox: { width: 250, height: 150 } },
        (decodedText) => {
          onScan(decodedText);
          stopScanner();
        },
        () => {
          // ignore per-frame "no code found" errors
        }
      )
      .catch((err) => {
        console.error("Camera start failed:", err);
      });

    return () => {
      stopScanner();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopScanner = () => {
    const scanner = scannerRef.current;
    if (scanner && scanner.isScanning) {
      scanner
        .stop()
        .then(() => scanner.clear())
        .catch(() => {});
    }
  };

  const handleClose = () => {
    stopScanner();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-xl w-full max-w-md p-5 relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>

        <h3 className="text-sm font-semibold text-gray-800 mb-4">
          Scan Barcode / QR Code
        </h3>

        <div
          id={containerId}
          className="w-full rounded-lg overflow-hidden bg-black min-h-[250px]"
        />

        <p className="text-xs text-gray-400 mt-3 text-center">
          Point your camera at a barcode or QR code
        </p>
      </div>
    </div>
  );
}