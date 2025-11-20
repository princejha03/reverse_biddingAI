import React from "react";

export default function Spinner() {
  return (
    <div className="spinner-container">
      <div className="spinner-content">
        <div className="spinner-ring"></div>
        <h1>Reverse Bidding Platform</h1>
        <p>Intelligent Vendor Discovery & Reverse Auctions</p>
        <img src="/logo.png" alt="ReverseBid AI Logo" width={180} />
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}
