import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (isSignup) {
      // Signup validation
      if (!fullName || !email || !company || !password || !confirmPassword) {
        setError("Please fill in all fields");
        return;
      }

      if (!validateEmail(email)) {
        setError("Please enter a valid email");
        return;
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      setSuccess("Account created successfully! Logging in...");
      setTimeout(() => {
        onLogin({ email, password, fullName, company, isNewUser: true });
      }, 1500);
    } else {
      // Login validation
      if (!email || !password) {
        setError("Please fill in all fields");
        return;
      }

      if (!validateEmail(email)) {
        setError("Please enter a valid email");
        return;
      }

      onLogin({ email, password });
    }
  };

  const toggleMode = () => {
    setIsSignup(!isSignup);
    setError("");
    setSuccess("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setFullName("");
    setCompany("");
  };

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="login-content">
        <div className="login-logo-section">
          <div className="login-logo-wrapper">
            <svg
              className="login-logo"
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="logoGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity="1" />
                  <stop offset="100%" stopColor="#0099cc" stopOpacity="1" />
                </linearGradient>
              </defs>
              {/* Brain icon */}
              <circle cx="50" cy="35" r="18" fill="url(#logoGradient)" />
              <path
                d="M 40 45 Q 35 55 40 65 L 60 65 Q 65 55 60 45"
                fill="url(#logoGradient)"
              />
              <circle cx="42" cy="38" r="4" fill="#fff" />
              <circle cx="58" cy="38" r="4" fill="#fff" />
              <circle cx="45" cy="55" r="3" fill="#fff" />
              <circle cx="55" cy="55" r="3" fill="#fff" />
              {/* Pulse effect circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#logoGradient)"
                strokeWidth="1"
                opacity="0.3"
              />
            </svg>
          </div>
          <h1 className="login-title">
            <span className="title-word">AI</span>
            <span className="title-word">Procurement</span>
            <span className="title-word">Hub</span>
          </h1>
          <p className="login-subtitle">Intelligent Vendor Management System</p>
        </div>

        <div className="login-card">
          <div className="login-tabs">
            <button
              className={`login-tab ${!isSignup ? "active" : ""}`}
              onClick={toggleMode}
            >
              <span className="tab-icon">🔐</span> Sign In
            </button>
            <button
              className={`login-tab ${isSignup ? "active" : ""}`}
              onClick={toggleMode}
            >
              <span className="tab-icon">✨</span> Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="login-form modern-form">
            {isSignup && (
              <>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="modern-input"
                  />
                </div>

                <div className="form-group">
                  <label>Company Name</label>
                  <input
                    type="text"
                    placeholder="Your Company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="modern-input"
                  />
                </div>
              </>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder={isSignup ? "your@company.com" : "Enter your email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="modern-input"
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder={isSignup ? "Min 6 characters" : "Enter password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="modern-input"
              />
            </div>

            {isSignup && (
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="modern-input"
                />
              </div>
            )}

            {error && (
              <div className="login-error">
                <span className="error-icon">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="login-success">
                <span className="success-icon">✓</span>
                <span>{success}</span>
              </div>
            )}

            <button type="submit" className="login-button modern-button">
              <span className="button-text">
                {isSignup ? "Create Account" : "Sign In"}
              </span>
              <span className="button-icon">→</span>
            </button>
          </form>

          <div className="login-toggle">
            {isSignup ? (
              <p>
                Already have an account?{" "}
                <button onClick={toggleMode} className="toggle-link">
                  Sign In
                </button>
              </p>
            ) : (
              <p>
                New to the platform?{" "}
                <button onClick={toggleMode} className="toggle-link">
                  Create Account
                </button>
              </p>
            )}
          </div>
        </div>

        <div className="login-features-modern">
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🤖</span>
              <h4>AI Automation</h4>
              <p>Smart procurement powered by AI</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">💬</span>
              <h4>WhatsApp Integration</h4>
              <p>Direct vendor communication</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🔥</span>
              <h4>Live Auctions</h4>
              <p>Reverse auction capabilities</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📊</span>
              <h4>Analytics</h4>
              <p>Real-time insights & reports</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🔐</span>
              <h4>Security</h4>
              <p>Enterprise-grade protection</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">⚡</span>
              <h4>Fast Discovery</h4>
              <p>Instant vendor matching</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
