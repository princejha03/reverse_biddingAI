import React, { useEffect, useState } from "react";

export default function Analytics({ onShowToast }) {
  const [savingsTrend, setSavingsTrend] = useState([
    50, 75, 60, 90, 110, 95, 130, 115, 140, 125,
  ]);
  const [liveSpend, setLiveSpend] = useState(4520000);
  const [liveSavingsPercent, setLiveSavingsPercent] = useState(18.5);

  // Auto animate numbers every few seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveSpend((prev) => prev + Math.floor(Math.random() * 20000 - 5000));
      setLiveSavingsPercent((prev) => {
        const change = (Math.random() * 0.4 - 0.2).toFixed(1);
        return Math.max(10, Math.min(25, prev + parseFloat(change)));
      });
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="tab-content">
      <div className="analytics modern-analytics">
        {/* Header */}
        <div className="analytics__header">
          <h2>
            <img
              src="https://img.icons8.com/?size=100&id=110187&format=png&color=000000"
              alt="Analytics"
            />
            Analytics & Insights
          </h2>
          <p>Real-time procurement intelligence powered by AI</p>
        </div>

        <div className="analytics__grid">
          {/* Savings Trend */}
          <div className="analytics-card modern-card">
            <div className="analytics-card-header">
              <div className="analytics-card-title">💰 Savings Trend</div>
              <button
                className="analytics-refresh"
                onClick={() => onShowToast("🔄 Trend refreshed", "info")}
              >
                ↻
              </button>
            </div>

            <div className="chart-area">
              {savingsTrend.map((val, i) => (
                <div
                  key={i}
                  className="chart-bar"
                  style={{
                    height: `${(val / Math.max(...savingsTrend)) * 100}%`,
                    animationDelay: `${i * 0.05}s`,
                  }}
                ></div>
              ))}
            </div>

            <div className="analytics-footer">
              Total Savings: <strong>₹10,65,000</strong>
            </div>
          </div>

          {/* Vendor Distribution */}
          <div className="analytics-card modern-card">
            <div className="analytics-card-header">
              <div className="analytics-card-title">🏢 Vendor Distribution</div>
              <div className="analytics-card-icon">📦</div>
            </div>

            <div className="progress-area">
              {[
                ["IT Equipment", 35, "var(--primary)"],
                ["Office Supplies", 25, "var(--accent-2)"],
                ["Industrial Equipment", 25, "var(--accent-1)"],
                ["Eco-Friendly", 15, "var(--secondary)"],
              ].map(([label, value, color], i) => (
                <div className="progress-item" key={i}>
                  <div className="progress-label">
                    <span>{label}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div
                      className="progress-bar"
                      style={{ width: `${value}%`, background: color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="analytics-card modern-card">
            <div className="analytics-card-header">
              <div className="analytics-card-title">📊 Performance Metrics</div>
              <div className="analytics-card-icon">⚡</div>
            </div>

            <div className="analytics-stat-grid">
              <div className="stat-box">
                <div className="stat-box-value">
                  ₹{(liveSpend / 100000).toFixed(1)}L
                </div>
                <div className="stat-box-label">Total Spend</div>
              </div>

              <div className="stat-box">
                <div className="stat-box-value">
                  {liveSavingsPercent.toFixed(1)}%
                </div>
                <div className="stat-box-label">Savings %</div>
              </div>

              <div className="stat-box">
                <div className="stat-box-value">127</div>
                <div className="stat-box-label">Auctions</div>
              </div>

              <div className="stat-box">
                <div className="stat-box-value">12</div>
                <div className="stat-box-label">Active Vendors</div>
              </div>

              <div className="stat-box">
                <div className="stat-box-value">94%</div>
                <div className="stat-box-label">Delivery Rate</div>
              </div>

              <div className="stat-box">
                <div className="stat-box-value">4.7★</div>
                <div className="stat-box-label">Avg Rating</div>
              </div>
            </div>
          </div>

          {/* Vendor Performance */}
          <div className="analytics-card modern-card">
            <div className="analytics-card-header">
              <div className="analytics-card-title">🎯 Vendor Performance</div>
              <div className="analytics-card-icon">⭐</div>
            </div>

            <div className="progress-area vendor-perf">
              {[
                { name: "TechPro Solutions", score: 92 },
                { name: "Office Supplies Central", score: 85 },
                { name: "Industrial Equipment Corp", score: 78 },
              ].map((vendor, idx) => (
                <div className="progress-item" key={idx}>
                  <div className="progress-label">
                    <span>{vendor.name}</span>
                    <span>{vendor.score}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div
                      className="progress-bar"
                      style={{ width: `${vendor.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="analytics-card modern-card">
            <div className="analytics-card-header">
              <div className="analytics-card-title">🤖 AI Insights</div>
              <div className="analytics-card-icon">✨</div>
            </div>

            <div className="ai-insights">
              <div className="insight-item">
                <span className="insight-icon">📉</span>
                <p>
                  Average laptop procurement price is projected to drop by{" "}
                  <strong>3.4% next month</strong>.
                </p>
              </div>

              <div className="insight-item">
                <span className="insight-icon">⚡</span>
                <p>
                  Green Solutions Ltd shows <strong>42% faster response</strong>{" "}
                  than category average.
                </p>
              </div>

              <div className="insight-item">
                <span className="insight-icon">💡</span>
                <p>
                  Reverse auctions saved <strong>₹2.3L more</strong> compared to
                  standard bidding.
                </p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="analytics-card modern-card">
            <div className="analytics-card-header">
              <div className="analytics-card-title">⏱ Recent Activity</div>
              <div className="analytics-card-icon">📁</div>
            </div>

            <div className="activity-list">
              {[
                {
                  action: "Auction Completed",
                  vendor: "TechPro Solutions",
                  time: "2 hours ago",
                },
                {
                  action: "Quote Received",
                  vendor: "Green Solutions Ltd",
                  time: "5 hours ago",
                },
                {
                  action: "Order Placed",
                  vendor: "Office Supplies Central",
                  time: "1 day ago",
                },
              ].map((item, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-left">
                    <div className="activity-title">{item.action}</div>
                    <div className="activity-vendor">{item.vendor}</div>
                  </div>
                  <div className="activity-time">{item.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
