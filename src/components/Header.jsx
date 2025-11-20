import React, { useState } from "react";

const TABS = [
  {
    id: "dashboard",
    label: "Dashboard",
    isImage: true,
    imageUrl:
      "https://img.icons8.com/?size=100&id=bf3uIIeYGULa&format=png&color=000000",
  },
  {
    id: "procurement",
    label: "New Request",
    isImage: true,
    imageUrl:
      "https://img.icons8.com/?size=100&id=33313&format=png&color=000000",
  },
  {
    id: "vendors",
    label: "Vendors",
    isImage: true,
    imageUrl:
      "https://img.icons8.com/?size=100&id=6GGp079FpE32&format=png&color=000000",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    isImage: true,
    imageUrl:
      "https://img.icons8.com/?size=100&id=16713&format=png&color=000000",
  },
  {
    id: "auction",
    label: "Live Auction",
    isImage: true,
    imageUrl:
      "https://img.icons8.com/?size=100&id=KONGl2AL0uQr&format=png&color=000000",
  },
  {
    id: "analytics",
    label: "Analytics",
    isImage: true,
    imageUrl:
      "https://img.icons8.com/?size=100&id=110187&format=png&color=000000",
  },
];

export default function Header({ currentTab, onTabChange, onLogout }) {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="header modern-header">
        <div className="header-background">
          <div className="header-gradient"></div>
        </div>

        <div className="container">
          <div className="header__content">
            {/* LOGO */}
            <div className="header__logo modern-logo">
              <img
                src="/logo.png"
                alt="ReverseBid AI Logo"
                className="logo-img"
                style={{ width: "88px", height: "98px", objectFit: "contain" }}
              />
              <div className="logo-text">
                <h1>Reverse-Bidding</h1>
                <span className="logo-badge">Agentic-AI</span>
              </div>
            </div>

            {/* RIGHT SIDE ACTIONS */}
            <div className="header__actions">
              <div className="header__status modern-status">
                <div className="status-item">
                  <div className="status-dot active"></div>
                  <span>System Active</span>
                </div>

                <div className="status-item">
                  <div className="ai-agents">
                    <span className="agent-indicator">⚡</span>
                  </div>
                  <span>3 AI Agents</span>
                </div>
              </div>

              {/* PROFILE DROPDOWN */}
              <div className="header__profile">
                <button
                  className="profile-button"
                  onClick={() => setShowDropdown(!showDropdown)}
                >
                  <span className="profile-avatar">👤</span>
                  <span className="profile-arrow">▼</span>
                </button>

                {showDropdown && (
                  <div className="profile-dropdown">
                    <button className="dropdown-item">
                      <span>👤</span> Profile Settings
                    </button>
                    <button className="dropdown-item">
                      <span>🔔</span> Notifications
                    </button>
                    <button className="dropdown-item">
                      <span>⚙️</span> Preferences
                    </button>

                    <div className="dropdown-divider"></div>

                    <button
                      className="dropdown-item logout"
                      onClick={() => {
                        setShowDropdown(false);
                        onLogout();
                      }}
                    >
                      <span>🚪</span> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="nav modern-nav">
        <div className="container">
          <div className="nav__tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                className={`nav__tab ${
                  currentTab === tab.id ? "nav__tab--active" : ""
                }`}
                onClick={() => onTabChange(tab.id)}
                title={tab.label}
              >
                <span className="nav__icon-wrapper">
                  <img
                    src={tab.imageUrl}
                    alt={tab.label}
                    className="nav__icon-image"
                    style={{ width: "18px", height: "18px" }}
                  />
                </span>

                <span className="nav__label">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
