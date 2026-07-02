import React, { useState } from "react";
import {
  ScanBarcode,
  Calendar,
  Minus,
  Plus,
  RotateCcw,
  CheckCircle2,
  Package,
  Check,
  X,
} from "lucide-react";
import ScannerModal from "../components/stock-control/ScannerModal";

function RecentTransactions() {
  const transactions = [
    { sku: "SKU-29301-X", detail: "25 Units • Global Logistics", time: "14:29" },
    { sku: "BTL-4402-Z", detail: "100 Units • Apex Mfg.", time: "11:05" },
    { sku: "HDW-109-M", detail: "5 Units • Zenith Elec.", time: "09:15" },
    { sku: "SKU-29301-X", detail: "12 Units • Global Logistics", time: "Yesterday" },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 w-full lg:w-80 shrink-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-800">Recent Transactions</h3>
        <button className="text-xs font-semibold text-blue-900 hover:underline">
          View History
        </button>
      </div>
      <div className="space-y-4">
        {transactions.map((t, i) => (
          <div key={i} className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-gray-100 flex items-center justify-center shrink-0">
                <Package size={16} className="text-gray-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{t.sku}</p>
                <p className="text-xs text-gray-400">{t.detail}</p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-gray-400">{t.time}</p>
              <p className="text-[11px] font-semibold text-emerald-500">SUCCESS</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Result Modal ----------
function ResultModal({ status, onClose }) {
  if (!status) return null;

  const isSuccess = status === "success";

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-xl p-8 w-full max-w-sm text-center shadow-xl">
        <div
          className={`w-14 h-14 rounded-full mx-auto flex items-center justify-center mb-4 ${
            isSuccess ? "bg-emerald-100" : "bg-red-100"
          }`}
        >
          {isSuccess ? (
            <Check className="text-emerald-500" size={28} />
          ) : (
            <X className="text-red-500" size={28} />
          )}
        </div>

        <h3 className="text-lg font-bold text-gray-900">
          {isSuccess ? "Stock Processed!" : "Process Failed"}
        </h3>
        <p className="text-sm text-gray-500 mt-2">
          {isSuccess
            ? "The inventory shipment has been recorded successfully in the system."
            : "Stock In Process unsuccessfully."}
        </p>

        <button
          onClick={onClose}
          className={`w-full mt-6 py-2.5 rounded-md text-sm font-semibold text-white ${
            isSuccess
              ? "bg-blue-900 hover:bg-blue-800"
              : "bg-gray-900 hover:bg-gray-800"
          }`}
        >
          {isSuccess ? "Continue" : "Dismiss"}
        </button>
      </div>
    </div>
  );
}

export default function StockControl() {
  const [stockType, setStockType] = useState("Import");
  const [quantity, setQuantity] = useState(1);
  const [supplier, setSupplier] = useState("");
  const [barcode, setBarcode] = useState("");
  const [modalStatus, setModalStatus] = useState(null); // null | "success" | "error"
  const [showScanner, setShowScanner] = useState(false);

  const handleProcessStockIn = () => {
    // TODO: replace this with a real API call.
    // Example:
    // try {
    //   await api.processStockIn({ stockType, supplier, barcode, quantity });
    //   setModalStatus("success");
    // } catch (err) {
    //   setModalStatus("error");
    // }

    // Simple validation-based demo logic:
    if (!supplier || !barcode) {
      setModalStatus("error");
      return;
    }
    setModalStatus("success");
  };

  const handleClearForm = () => {
    setStockType("Import");
    setQuantity(1);
    setSupplier("");
    setBarcode("");
  };

  const handleCloseModal = () => {
    const wasSuccess = modalStatus === "success";
    setModalStatus(null);
    if (wasSuccess) handleClearForm();
  };

  return (
    <>
      {/* Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        <button className="px-4 py-2 rounded-md text-sm font-semibold bg-emerald-500 text-white">
          Stock In
        </button>
        <button className="px-4 py-2 rounded-md text-sm font-semibold border border-gray-300 text-gray-600 hover:bg-gray-50">
          Stock Out
        </button>
        <button className="px-4 py-2 rounded-md text-sm font-semibold border border-gray-300 text-gray-600 hover:bg-gray-50">
          History
        </button>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Stock Control <span className="text-emerald-500">Stock In</span>
        </h2>
        <p className="text-sm text-gray-500">
          Process new inventory arrivals. Ensure all fields are verified.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left: Form */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Stock In Type + Supplier */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-gray-400 uppercase mb-2">
                  Stock In Type
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setStockType("Import")}
                    className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
                      stockType === "Import"
                        ? "bg-blue-900 text-white"
                        : "border border-gray-300 text-gray-600"
                    }`}
                  >
                    Import
                  </button>
                  <button
                    onClick={() => setStockType("Return")}
                    className={`flex-1 py-2 rounded-md text-sm font-semibold transition-colors ${
                      stockType === "Return"
                        ? "bg-blue-900 text-white"
                        : "border border-gray-300 text-gray-600"
                    }`}
                  >
                    Return
                  </button>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-wide text-gray-400 uppercase mb-2">
                  Supplier
                </p>
                <select
                  value={supplier}
                  onChange={(e) => setSupplier(e.target.value)}
                  className="w-full border border-gray-300 rounded-md text-sm px-3 py-2.5 text-gray-600"
                >
                  <option value="">Select Supplier</option>
                  <option value="Global Logistics">Global Logistics</option>
                  <option value="Apex Mfg.">Apex Mfg.</option>
                  <option value="Zenith Elec.">Zenith Elec.</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Scan */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <p className="text-[11px] font-semibold tracking-wide text-gray-400 uppercase mb-3">
              Product Scan &amp; Identification
            </p>
            <div
              onClick={() => setShowScanner(true)}
              className="border-2 border-dashed border-gray-200 rounded-lg py-8 flex flex-col items-center justify-center gap-2 text-blue-900 cursor-pointer hover:bg-blue-50/50 transition-colors"
            >
              <ScanBarcode size={28} />
              <span className="text-sm font-semibold">Connect Scanner or Tap to Scan</span>
            </div>
            <input
              type="text"
              value={barcode}
              onChange={(e) => setBarcode(e.target.value)}
              placeholder="Enter barcode manually..."
              className="w-full mt-4 border border-gray-200 bg-gray-50 rounded-md text-sm px-3 py-2.5 placeholder-gray-400"
            />
          </div>

          {/* Quantity + Date */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-gray-400 uppercase mb-2">
                  Quantity (Units)
                </p>
                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-full sm:w-40">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-gray-500 hover:bg-gray-50"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="flex-1 text-center text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-gray-500 hover:bg-gray-50"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-wide text-gray-400 uppercase mb-2">
                  Transaction Date
                </p>
                <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2.5 text-sm text-gray-600">
                  <Calendar size={15} className="text-gray-400" />
                  09 Jun 2026 15:10
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={handleClearForm}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-gray-300 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              <RotateCcw size={15} />
              Clear Form
            </button>
            <button
              onClick={handleProcessStockIn}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-blue-900 text-white text-sm font-semibold hover:bg-blue-800"
            >
              <CheckCircle2 size={15} />
              Process Stock In
            </button>
          </div>
        </div>

        {/* Right: Recent Transactions */}
        <RecentTransactions />
      </div>

      <ResultModal status={modalStatus} onClose={handleCloseModal} />

      {showScanner && (
        <ScannerModal
          onScan={(code) => {
            setBarcode(code);
            setShowScanner(false);
          }}
          onClose={() => setShowScanner(false)}
        />
      )}
    </>
  );
}