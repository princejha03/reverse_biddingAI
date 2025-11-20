import React, { useState, useEffect, useMemo } from "react";

const INITIAL_AUCTION_SECONDS = 5 * 60 + 23; // 5:23

export default function Auction({ onShowToast }) {
  const [timeLeft, setTimeLeft] = useState(INITIAL_AUCTION_SECONDS);

  const [bids, setBids] = useState([
    {
      vendor: "Industrial Equipment Corp",
      amount: 47500,
      time: "14:35",
      status: "leading",
      source: "human",
    },
    {
      vendor: "TechPro Solutions",
      amount: 48000,
      time: "14:30",
      status: "outbid",
      source: "human",
    },
    {
      vendor: "Office Supplies Central",
      amount: 49500,
      time: "14:25",
      status: "outbid",
      source: "human",
    },
  ]);

  const [newBidVendor, setNewBidVendor] = useState("");
  const [newBidAmount, setNewBidAmount] = useState("");
  const [autoBidEnabled, setAutoBidEnabled] = useState(false);
  const [hasEndedToast, setHasEndedToast] = useState(false);

  // ------------ Derived values ------------

  const formattedTime = useMemo(() => {
    const mins = Math.max(0, Math.floor(timeLeft / 60));
    const secs = Math.max(0, timeLeft % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }, [timeLeft]);

  const progress = useMemo(() => {
    return Math.max(0, (timeLeft / INITIAL_AUCTION_SECONDS) * 100);
  }, [timeLeft]);

  const stage = useMemo(() => {
    if (timeLeft <= 0) return "ended";
    if (timeLeft <= 60) return "final-call";
    if (timeLeft <= INITIAL_AUCTION_SECONDS * 0.5) return "running";
    return "warming-up";
  }, [timeLeft]);

  // Sort bids by amount (reverse auction: lower is better)
  const sortedBids = useMemo(() => {
    const next = [...bids].sort((a, b) => a.amount - b.amount);
    return next.map((bid, idx) => ({
      ...bid,
      status: idx === 0 ? "leading" : "outbid",
    }));
  }, [bids]);

  const currentLeader = sortedBids[0];

  const aiSuggestedBid = useMemo(() => {
    if (!currentLeader) return "";
    const suggested = Math.max(1000, currentLeader.amount - 250);
    return suggested;
  }, [currentLeader]);

  // ------------ Timer effect ------------

  useEffect(() => {
    if (timeLeft <= 0) {
      if (!hasEndedToast) {
        onShowToast("🏁 Auction ended!", "info");
        setHasEndedToast(true);
      }
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, hasEndedToast, onShowToast]);

  // ------------ Auto-bid AI Agent ------------

  useEffect(() => {
    if (!autoBidEnabled || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setBids((prevBids) => {
        if (prevBids.length === 0) return prevBids;

        const leader = [...prevBids].sort((a, b) => a.amount - b.amount)[0];

        const newAmount = Math.max(
          leader.amount - (Math.floor(Math.random() * 200) + 50),
          1000
        );

        const newBid = {
          vendor: "AI SmartBid Agent",
          amount: newAmount,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          status: "leading",
          source: "ai",
        };

        onShowToast("🤖 AI SmartBid placed a new bid", "info");
        return [...prevBids, newBid];
      });
    }, 9000); // every 9s

    return () => clearInterval(interval);
  }, [autoBidEnabled, timeLeft, onShowToast]);

  // ------------ Handlers ------------

  const handleManualBid = (e) => {
    e.preventDefault();
    if (timeLeft <= 0) {
      onShowToast("⏱ Auction has already ended", "error");
      return;
    }

    if (!newBidVendor || !newBidAmount) {
      onShowToast("⚠️ Please enter vendor name and amount", "error");
      return;
    }

    const amountNum = Number(newBidAmount);
    if (Number.isNaN(amountNum) || amountNum <= 0) {
      onShowToast("⚠️ Please enter a valid bid amount", "error");
      return;
    }

    if (currentLeader && amountNum >= currentLeader.amount) {
      onShowToast(
        `⚠️ Bid must be lower than current leader (₹${currentLeader.amount.toLocaleString()})`,
        "error"
      );
      return;
    }

    const newBid = {
      vendor: newBidVendor,
      amount: amountNum,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "leading",
      source: "human",
    };

    setBids((prev) => [...prev, newBid]);
    setNewBidVendor("");
    setNewBidAmount("");
    onShowToast("✅ Bid placed successfully!", "success");
  };

  const toggleAutoBid = () => {
    setAutoBidEnabled((prev) => !prev);
    onShowToast(
      !autoBidEnabled ? "🤖 AI SmartBid enabled" : "⏹ AI SmartBid disabled",
      "info"
    );
  };

  // ------------ Tiny Bid Trend Sparkline ------------

  const bidTrendPath = useMemo(() => {
    if (!sortedBids.length) return "";
    const amounts = sortedBids.map((b) => b.amount);
    const min = Math.min(...amounts);
    const max = Math.max(...amounts);
    const range = max - min || 1;
    const width = 120;
    const height = 40;

    return sortedBids
      .map((b, idx) => {
        const x = (idx / Math.max(sortedBids.length - 1, 1)) * width;
        const y = height - ((b.amount - min) / range) * height;
        return `${x},${y}`;
      })
      .join(" ");
  }, [sortedBids]);

  return (
    <section className="tab-content">
      <div className="auction modern-auction">
        <div className="auction__header modern-section-header">
          <div>
            <h2>
              <img
                src="https://img.icons8.com/?size=100&id=KONGl2AL0uQr&format=png&color=000000"
                alt="Auction"
                style={{
                  width: "30px",
                  height: "30px",
                  marginRight: "10px",
                  verticalAlign: "middle",
                }}
              />
              Live Reverse Auction
            </h2>
            <p className="section-subtitle">
              Real-time bidding in progress. Lowest bid wins.
            </p>
          </div>
          <div className="auction-stage">
            <span className={`stage-badge stage-${stage}`}>
              {stage === "warming-up" && "🟢 Auction Running"}
              {stage === "running" && "🟡 Mid Auction"}
              {stage === "final-call" && "🔴 Final Call"}
              {stage === "ended" && "🏁 Auction Ended"}
            </span>
          </div>
        </div>

        <div className="auction-container">
          {/* LEFT SIDE: Main Auction */}
          <div className="auction-main">
            {/* Timer Card */}
            <div className="auction-timer-card modern-card">
              <div className="timer-header">
                <span className="live-badge">
                  ● {stage === "ended" ? "ENDED" : "LIVE"}
                </span>
                <span className="time-label">Time Remaining</span>
              </div>
              <div className="timer-display">{formattedTime}</div>
              <div className="timer-progress">
                <div
                  className="progress-bar"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="timer-footer">
                <span className="hint">Reverse auction • Lowest bid wins</span>
              </div>
            </div>

            {/* Item Details + Trend */}
            <div className="auction-item-card modern-card">
              <div className="item-details">
                <div>
                  <h3 className="item-name">Office Laptops Procurement</h3>
                  <div className="item-specs">
                    <span className="spec-badge">📦 50 Units</span>
                    <span className="spec-badge">💰 Budget: ₹25,00,000</span>
                    <span className="spec-badge">
                      🏢 Category: IT Equipment
                    </span>
                  </div>
                </div>
              </div>

              {/* Bid Trend */}
              <div className="item-trend">
                <div className="trend-header">
                  <span className="trend-title">Bid Trend</span>
                  <span className="trend-meta">
                    {sortedBids.length} bids placed
                  </span>
                </div>
                <svg
                  className="trend-chart"
                  viewBox="0 0 120 40"
                  preserveAspectRatio="none"
                >
                  <polyline
                    fill="none"
                    stroke="url(#trendGradient)"
                    strokeWidth="2"
                    points={bidTrendPath}
                  />
                  <defs>
                    <linearGradient
                      id="trendGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#22c55e" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Current Leader Card */}
            {currentLeader && (
              <div className="leader-card modern-card">
                <div className="leader-crown">👑</div>
                <h4 className="leader-title">Current Leader</h4>
                <div className="leader-info">
                  <div className="leader-vendor">{currentLeader.vendor}</div>
                  <div className="leader-amount">
                    ₹{currentLeader.amount.toLocaleString()}
                  </div>
                  <div className="leader-per-unit">per unit</div>
                  <div className="leader-total">
                    Total:{" "}
                    <strong>
                      ₹{(currentLeader.amount * 50).toLocaleString()}
                    </strong>
                  </div>
                  {currentLeader.source === "ai" && (
                    <div className="leader-tag">🤖 AI Bid</div>
                  )}
                </div>
              </div>
            )}

            {/* Place Bid Card */}
            <div className="place-bid-card modern-card">
              <div className="place-bid-header">
                <h4>Place New Bid</h4>
                {currentLeader && (
                  <span className="current-ref">
                    Current best: ₹{currentLeader.amount.toLocaleString()}
                  </span>
                )}
              </div>

              <form className="bid-form" onSubmit={handleManualBid}>
                <div className="bid-form-row">
                  <div className="form-group">
                    <label>Vendor Name</label>
                    <input
                      type="text"
                      className="modern-input"
                      placeholder="Your vendor name"
                      value={newBidVendor}
                      onChange={(e) => setNewBidVendor(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Bid Amount (per unit)</label>
                    <input
                      type="number"
                      className="modern-input"
                      placeholder={
                        aiSuggestedBid
                          ? `e.g. ${aiSuggestedBid}`
                          : "Enter amount"
                      }
                      value={newBidAmount}
                      onChange={(e) => setNewBidAmount(e.target.value)}
                    />
                  </div>
                </div>

                <div className="bid-footer-row">
                  <button type="submit" className="btn-modern btn-primary">
                    <span>📨</span> Submit Bid
                  </button>

                  <button
                    type="button"
                    className="btn-modern btn-ghost"
                    onClick={() => {
                      if (aiSuggestedBid) {
                        setNewBidAmount(aiSuggestedBid);
                        onShowToast(
                          `🤖 Suggested bid pre-filled: ₹${aiSuggestedBid.toLocaleString()}`,
                          "info"
                        );
                      }
                    }}
                  >
                    🤖 Use AI Suggestion
                  </button>
                </div>

                <label className="auto-bid-toggle">
                  <input
                    type="checkbox"
                    checked={autoBidEnabled}
                    onChange={toggleAutoBid}
                  />
                  <span className="toggle-label">
                    Enable AI SmartBid agent to auto-bid
                  </span>
                </label>
              </form>
            </div>
          </div>

          {/* RIGHT SIDE: Sidebar */}
          <div className="auction-sidebar">
            {/* Bid History Card */}
            <div className="bids-card modern-card">
              <div className="bids-header">
                <h4>📊 Bid History</h4>
                <span className="bids-count">{sortedBids.length}</span>
              </div>
              <div className="bids-list">
                {sortedBids.map((bid, idx) => (
                  <div
                    key={idx}
                    className={`bid-item bid-status-${bid.status} ${
                      idx === 0 ? "bid-leading" : ""
                    }`}
                  >
                    <div className="bid-info">
                      <div className="bid-vendor-name">
                        {bid.vendor}{" "}
                        {bid.source === "ai" && (
                          <span className="bid-source-tag">AI</span>
                        )}
                      </div>
                      <div className="bid-time">at {bid.time}</div>
                    </div>
                    <div className="bid-details">
                      <div className="bid-amount">
                        ₹{bid.amount.toLocaleString()}
                      </div>
                      <span className={`bid-status-badge status-${bid.status}`}>
                        {bid.status === "leading" && "🏆"}
                        {bid.status === "outbid" && "⏷"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications Button */}
            <button
              className="btn-modern btn-primary"
              onClick={() =>
                onShowToast("🔔 Auction notifications enabled!", "success")
              }
              style={{
                width: "100%",
                padding: "14px 24px",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              <span>🔔</span> Enable Notifications
            </button>

            {/* Mini Summary */}
            <div className="auction-summary modern-card">
              <h4>Today’s Auction Summary</h4>
              <div className="summary-row">
                <span>Total bids</span>
                <strong>{sortedBids.length}</strong>
              </div>
              {currentLeader && (
                <>
                  <div className="summary-row">
                    <span>Best price</span>
                    <strong>₹{currentLeader.amount.toLocaleString()}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Estimated savings</span>
                    <strong>~₹3,50,000</strong>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Simple "ended" strip if auction is finished */}
        {stage === "ended" && (
          <div className="auction-ended-banner">
            🏁 Auction has ended. Export summary or notify winning vendor from
            the dashboard.
          </div>
        )}
      </div>
    </section>
  );
}
