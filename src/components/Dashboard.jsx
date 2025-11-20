import React, { useState, useEffect } from "react";

export default function Dashboard({ onShowToast }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const [procurements] = useState([
    {
      id: 1,
      title: "Office Laptops",
      category: "IT Equipment",
      quantity: 50,
      budget: "₹25,00,000",
      deadline: "2025-11-15",
      status: "In Auction",
      created: "2025-10-09",
    },
    {
      id: 2,
      title: "Office Furniture",
      category: "Furniture",
      quantity: 100,
      budget: "₹15,00,000",
      deadline: "2025-11-30",
      status: "Vendor Discovery",
      created: "2025-10-08",
    },
  ]);

  const [agents] = useState([
    {
      id: 1,
      name: "Vendor Discovery Agent",
      status: "active",
      task: "Searching JustDial for office furniture vendors",
      performance: 95,
      tasksCompleted: 156,
    },
    {
      id: 2,
      name: "WhatsApp Messaging Agent",
      status: "active",
      task: "Sending procurement requests to 15 vendors",
      performance: 98,
      tasksCompleted: 342,
    },
    {
      id: 3,
      name: "Auction Management Agent",
      status: "monitoring",
      task: "Monitoring live auction for laptops",
      performance: 97,
      tasksCompleted: 89,
    },
  ]);

  const [activities] = useState([
    "New vendor discovered: Smart Tech Solutions",
    "Auction started for Office Laptops",
    "WhatsApp message sent to 15 vendors",
    "Bid received from Industrial Equipment Corp",
    "Vendor verification completed",
    "Cost savings of ₹2,50,000 achieved",
  ]);

  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const formattedTime = now.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="tab-content">
      <div className="dashboard modern-dashboard">
        {/* HEADER */}
        <div className="dashboard__header modern-header-section">
          <div>
            <h2 className="dashboard-title">System Overview</h2>
            <p className="header-subtitle">
              Real-time procurement intelligence & autonomous agents
            </p>
          </div>
          <div className="dashboard__right-header">
            <div className="pill pill-soft">
              <span className="pill-dot" />
              Live
            </div>
            <div className="dashboard__date">
              <span className="date-main">{formattedDate}</span>
              <span className="date-sub">{formattedTime}</span>
            </div>
          </div>
        </div>

        {/* TOP STATS GRID */}
        <div className="dashboard__grid modern-stat-grid">
          <div className="stat-card modern-stat-card gradient-1">
            <div className="stat-card-background" />
            <div className="stat-card__icon">
              <img
                src="https://img.icons8.com/?size=100&id=N8JEjwRoLoxm&format=png&color=000000"
                alt="Total Savings"
              />
            </div>
            <div className="stat-card__content">
              <h3>Total Savings</h3>
              <div className="stat-card__value">₹12,50,000</div>
              <div className="stat-card__meta">
                <span className="stat-tag">This month</span>
                <span className="stat-card__change trending-up">
                  ↗ +15% vs last month
                </span>
              </div>
            </div>
          </div>

          <div className="stat-card modern-stat-card gradient-2">
            <div className="stat-card-background" />
            <div className="stat-card__icon">
              <img
                src="https://img.icons8.com/?size=100&id=6GGp079FpE32&format=png&color=000000"
                alt="Vendors"
              />
            </div>
            <div className="stat-card__content">
              <h3>Vendors Discovered</h3>
              <div className="stat-card__value">247</div>
              <div className="stat-card__meta">
                <span className="stat-tag">Auto-discovered</span>
                <span className="stat-card__change trending-up">
                  ↗ +12 today
                </span>
              </div>
            </div>
          </div>

          <div className="stat-card modern-stat-card gradient-3">
            <div className="stat-card-background" />
            <div className="stat-card__icon">
              <img
                src="https://img.icons8.com/?size=100&id=KONGl2AL0uQr&format=png&color=000000"
                alt="Auction"
              />
            </div>
            <div className="stat-card__content">
              <h3>Active Auctions</h3>
              <div className="stat-card__value">3</div>
              <div className="stat-card__meta">
                <span className="stat-tag stat-tag-warning">High priority</span>
                <span className="stat-card__change warning">
                  2 closing soon
                </span>
              </div>
            </div>
          </div>

          <div className="stat-card modern-stat-card gradient-4">
            <div className="stat-card-background" />
            <div className="stat-card__icon">
              <img
                src="https://img.icons8.com/?size=100&id=81473&format=png&color=000000"
                alt="Success Rate"
              />
            </div>
            <div className="stat-card__content">
              <h3>Success Rate</h3>
              <div className="stat-card__value">94%</div>
              <div className="stat-card__meta">
                <span className="stat-tag">AI-optimized</span>
                <span className="stat-card__change trending-up">
                  ↗ +2% improvement
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT GRID */}
        <div className="dashboard__content">
          <div className="dashboard__left">
            {/* PROCUREMENT CARD */}
            <div className="card modern-card">
              <div className="card__header modern-card-header">
                <div>
                  <h3>
                    <img
                      src="https://img.icons8.com/?size=100&id=33313&format=png&color=000000"
                      alt="Procurement"
                      className="card-icon"
                    />
                    Active Procurement Requests
                  </h3>
                  <p className="card-subtitle">
                    {procurements.length} ongoing requests
                  </p>
                </div>
                <button className="btn-modern btn-chip">
                  View all requests
                </button>
              </div>
              <div className="card__body">
                <div className="procurement-list">
                  {procurements.map((req) => (
                    <div
                      key={req.id}
                      className="procurement-item modern-procurement-item"
                    >
                      <div className="procurement-item__left">
                        <div className="vertical-indicator" />
                        <div className="procurement-item__info">
                          <h4>{req.title}</h4>
                          <div className="procurement-item__category">
                            {req.category}
                          </div>
                          <div className="procurement-item__meta">
                            <span className="meta-badge">
                              📦 {req.quantity}
                            </span>
                            <span className="meta-badge">💵 {req.budget}</span>
                            <span className="meta-badge subtle">
                              Created {req.created}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="procurement-item__right">
                        <div
                          className={`status modern-status status--${
                            req.status === "In Auction" ? "warning" : "info"
                          }`}
                        >
                          {req.status === "In Auction" ? (
                            <>
                              <img
                                src="https://img.icons8.com/?size=100&id=KONGl2AL0uQr&format=png&color=000000"
                                alt="In Auction"
                                className="status-icon"
                              />
                              {req.status}
                            </>
                          ) : (
                            <>🔍 {req.status}</>
                          )}
                        </div>
                        <div className="deadline-pill">
                          ⏱ Deadline: <strong>{req.deadline}</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AGENT CARD */}
            <div className="card modern-card">
              <div className="card__header modern-card-header">
                <div>
                  <h3>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      className="card-icon"
                    >
                      <rect
                        x="3"
                        y="7"
                        width="18"
                        height="10"
                        rx="2"
                        fill="#0f1419"
                      />
                      <path d="M8 7v-2a4 4 0 0 1 8 0v2" fill="#00d4ff" />
                      <circle cx="9" cy="11" r="1.2" fill="#fff" />
                      <circle cx="15" cy="11" r="1.2" fill="#fff" />
                    </svg>
                    AI Agent Status
                  </h3>
                  <p className="card-subtitle">
                    Autonomous agents orchestrating procurement
                  </p>
                </div>
                <span className="pill pill-outline">
                  {agents.filter((a) => a.status === "active").length} active
                </span>
              </div>
              <div className="card__body">
                <div className="agent-list">
                  {agents.map((agent) => (
                    <div
                      key={agent.id}
                      className="agent-item modern-agent-item"
                    >
                      <div className="agent-main">
                        <div
                          className="agent-status-indicator"
                          title={agent.status}
                          data-status={agent.status}
                        />
                        <div className="agent-item__info">
                          <h5>
                            {agent.name}
                            <span className="agent-status-text">
                              {agent.status}
                            </span>
                          </h5>
                          <div className="agent-item__task">{agent.task}</div>
                        </div>
                      </div>
                      <div className="agent-item__performance">
                        <div className="performance-ring">
                          <div
                            className="performance-ring__inner"
                            style={{
                              background: `conic-gradient(#00d4ff 0deg ${
                                agent.performance * 3.6
                              }deg, rgba(255,255,255,0.08) 0deg)`,
                            }}
                          >
                            <span>{agent.performance}%</span>
                          </div>
                        </div>
                        <div className="agent-tasks">
                          {agent.tasksCompleted} tasks
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: ACTIVITY */}
          <div className="dashboard__right">
            <div className="card modern-card">
              <div className="card__header modern-card-header">
                <div>
                  <h3>⚡ Recent Activity</h3>
                  <p className="card-subtitle">Live system events</p>
                </div>
              </div>
              <div className="card__body">
                <div className="activity-feed modern-activity-feed">
                  <div className="activity-timeline-line" />
                  {activities.map((activity, idx) => (
                    <div
                      key={idx}
                      className="activity-item modern-activity-item"
                    >
                      <div className="activity-dot" />
                      <div className="activity-content">
                        <p>{activity}</p>
                        <div className="activity-time">
                          {Math.floor(Math.random() * 30) + 1} min ago
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* OPTIONAL: MINI SUMMARY CARD */}
            <div className="card modern-card mini-summary-card">
              <div className="card__header modern-card-header">
                <div>
                  <h3>AI Snapshot</h3>
                  <p className="card-subtitle">Today’s impact</p>
                </div>
              </div>
              <div className="card__body mini-summary-body">
                <div className="mini-summary-row">
                  <span>📉 Avg. bid reduction</span>
                  <strong>13.4%</strong>
                </div>
                <div className="mini-summary-row">
                  <span>🤖 Agent actions</span>
                  <strong>47</strong>
                </div>
                <div className="mini-summary-row">
                  <span>✅ Verified vendors today</span>
                  <strong>8</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
