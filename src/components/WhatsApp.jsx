import React, { useState } from "react";

export default function WhatsApp({ onShowToast }) {
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [messageContent, setMessageContent] = useState(
    "Initial Procurement Request"
  );

  const vendors = [
    { id: 1, name: "TechPro Solutions" },
    { id: 2, name: "Office Supplies Central" },
    { id: 3, name: "Industrial Equipment Corp" },
    { id: 4, name: "Green Solutions Ltd" },
  ];

  const handleSendMessages = (e) => {
    e.preventDefault();
    if (selectedVendors.length === 0) {
      onShowToast("⚠️ Please select at least one vendor", "error");
      return;
    }
    onShowToast(
      `📱 Sending to ${selectedVendors.length} vendor${
        selectedVendors.length !== 1 ? "s" : ""
      }...`,
      "info"
    );
    setTimeout(() => {
      onShowToast(
        `✅ Messages sent to ${selectedVendors.length} vendor${
          selectedVendors.length !== 1 ? "s" : ""
        }!`,
        "success"
      );
    }, 1500);
  };

  return (
    <section className="tab-content">
      <div className="whatsapp modern-whatsapp">
        <div className="whatsapp__header modern-section-header">
          <div>
            <h2>
              <img
                src="https://img.icons8.com/?size=100&id=16713&format=png&color=000000"
                alt="WhatsApp Icon"
                style={{
                  width: "30px",
                  height: "30px",
                  verticalAlign: "middle",
                  marginRight: "10px",
                }}
              />
              WhatsApp Messaging Hub
            </h2>
            <p className="section-subtitle">
              Send targeted procurement requests to vendors instantly
            </p>
          </div>
        </div>

        <div className="whatsapp-container">
          {/* Message Composer Card */}
          <div className="message-composer-card modern-card">
            <div className="composer-header">
              <h3>✍️ Message Composer</h3>
            </div>

            <form onSubmit={handleSendMessages} className="modern-form">
              <div className="form-group">
                <label className="form-label">Message Template</label>
                <select
                  className="modern-input"
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                >
                  <option value="Initial Procurement Request">
                    Initial Procurement Request
                  </option>
                  <option value="Urgent Order Request">
                    Urgent Order Request
                  </option>
                  <option value="Auction Invitation">Auction Invitation</option>
                  <option value="Quote Request">Quote Request</option>
                  <option value="Winner Announcement">
                    Winner Announcement
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Message Content</label>
                <div className="message-preview">{messageContent}</div>
                <textarea
                  className="modern-input"
                  rows="6"
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                  style={{ resize: "vertical" }}
                />
              </div>

              <button
                type="submit"
                className="btn-modern btn-primary"
                style={{
                  width: "100%",
                  padding: "14px 24px",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                <span>📱</span> Send to {selectedVendors.length} Vendor
                {selectedVendors.length !== 1 ? "s" : ""}
              </button>
            </form>
          </div>

          {/* Vendor Selector Card */}
          <div className="vendor-selector-card modern-card">
            <div className="selector-header">
              <h3>🎯 Select Vendors</h3>
              <span className="vendor-count">{selectedVendors.length}</span>
            </div>

            <div className="vendor-checkboxes-grid">
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className={`vendor-checkbox-item ${
                    selectedVendors.includes(vendor.id) ? "selected" : ""
                  }`}
                  onClick={() => {
                    setSelectedVendors((prev) =>
                      prev.includes(vendor.id)
                        ? prev.filter((id) => id !== vendor.id)
                        : [...prev, vendor.id]
                    );
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedVendors.includes(vendor.id)}
                    onChange={() => {}}
                    style={{
                      width: "18px",
                      height: "18px",
                      cursor: "pointer",
                      accentColor: "var(--primary)",
                    }}
                  />
                  <span className="vendor-name">{vendor.name}</span>
                  {selectedVendors.includes(vendor.id) && (
                    <span className="vendor-check">✓</span>
                  )}
                </div>
              ))}
            </div>

            {/* Stats Card */}
            <div className="selection-stats">
              <div className="stat-value">{selectedVendors.length}</div>
              <div className="stat-label">Vendors Selected</div>
              <div className="stat-note">
                {selectedVendors.length > 0
                  ? "Ready to send"
                  : "Select vendors"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
