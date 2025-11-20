import React, { useState, useEffect } from "react";
import Spinner from "./components/Spinner";
import Login from "./components/Login";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Procurement from "./components/Procurement";
import Vendors from "./components/Vendors";
import WhatsApp from "./components/WhatsApp";
import Auction from "./components/Auction";
import Analytics from "./components/Analytics";
import Toast from "./components/Toast";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentTab, setCurrentTab] = useState("dashboard");
  const [toasts, setToasts] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (credentials) => {
    // Basic validation
    if (credentials.email && credentials.password) {
      const userData = {
        email: credentials.email,
        fullName: credentials.fullName || "User",
        company: credentials.company || "Company",
        isNewUser: credentials.isNewUser || false,
      };
      setUser(userData);
      setIsLoggedIn(true);

      if (credentials.isNewUser) {
        showToast(
          `👋 Welcome ${userData.fullName}! Your account is ready.`,
          "success"
        );
      } else {
        showToast("✅ Login successful!", "success");
      }
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentTab("dashboard");
    showToast("👋 Logged out successfully", "info");
  };

  const showToast = (message, type = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  if (isLoading) {
    return <Spinner />;
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Header
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        onLogout={handleLogout}
        user={user}
      />

      <main className="main">
        <div className="container">
          {currentTab === "dashboard" && <Dashboard onShowToast={showToast} />}
          {currentTab === "procurement" && (
            <Procurement onShowToast={showToast} />
          )}
          {currentTab === "vendors" && <Vendors onShowToast={showToast} />}
          {currentTab === "whatsapp" && <WhatsApp onShowToast={showToast} />}
          {currentTab === "auction" && <Auction onShowToast={showToast} />}
          {currentTab === "analytics" && <Analytics onShowToast={showToast} />}
        </div>
      </main>

      {toasts.map((toast) => (
        <Toast key={toast.id} message={toast.message} type={toast.type} />
      ))}
    </div>
  );
}
