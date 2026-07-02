import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard";
import StockControl from "./pages/StockControl";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stock-control" element={<StockControl />} />
          {/* Add more routes later: /users, /products, /purchasing, /reports */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}