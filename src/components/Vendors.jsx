import React, { useState } from "react";

export default function Vendors({ onShowToast }) {
  // -----------------------------------------
  // 🔥 DEFAULT STATIC VENDORS (NO CHANGE)
  // -----------------------------------------
  const staticVendors = [
    {
      id: 1,
      name: "TechPro Solutions",
      category: "IT Equipment",
      rating: 4.8,
      location: "Mumbai, India",
      services: ["Laptops", "Servers", "Networking Equipment"],
      responseTime: "2 hours",
      verified: true,
      recentDeals: 156,
    },
    {
      id: 2,
      name: "Office Supplies Central",
      category: "Office Supplies",
      rating: 4.5,
      location: "Delhi, India",
      services: ["Stationery", "Furniture", "Office Equipment"],
      responseTime: "1 hour",
      verified: true,
      recentDeals: 89,
    },
    {
      id: 3,
      name: "Industrial Equipment Corp",
      category: "Industrial Equipment",
      rating: 4.7,
      location: "Pune, India",
      services: ["Machinery", "Tools", "Safety Equipment"],
      responseTime: "3 hours",
      verified: false,
      recentDeals: 42,
    },
    {
      id: 4,
      name: "Green Solutions Ltd",
      category: "Eco-Friendly Products",
      rating: 4.6,
      location: "Bangalore, India",
      services: ["Solar Panels", "LED Lighting", "Recycled Materials"],
      responseTime: "4 hours",
      verified: true,
      recentDeals: 67,
    },
  ];

  // -----------------------------------------
  // 🔥 STATE SETUP — IMPORTANT CHANGE
  // Previously you had 2 vendor states. Now only 1.
  // -----------------------------------------
  const [vendors, setVendors] = useState(staticVendors); // 🔥 UPDATED
  const [loadingDiscovery, setLoadingDiscovery] = useState(false); // 🔥 NEW

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [selectedVendors, setSelectedVendors] = useState([]);

  // -----------------------------------------
  // 🔥 FILTERS + SORT — No changes needed
  // -----------------------------------------
  const filteredVendors = vendors
    .filter((v) => {
      const matchesSearch =
        v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.services.some((s) =>
          s.toLowerCase().includes(searchTerm.toLowerCase())
        );
      const matchesCategory = !categoryFilter || v.category === categoryFilter;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "responseTime") {
        const aTime = parseInt(a.responseTime);
        const bTime = parseInt(b.responseTime);
        return aTime - bTime;
      }
      if (sortBy === "deals") return b.recentDeals - a.recentDeals;
      return 0;
    });

  // -----------------------------------------
  // 🔥 VENDOR SELECTION — No change
  // -----------------------------------------
  const toggleVendorSelection = (id) => {
    setSelectedVendors((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  // -----------------------------------------
  // 🔥 MAIN UPDATE: AUTO-DISCOVER via n8n
  // THIS IS THE MOST IMPORTANT PART
  // -----------------------------------------
  const handleDiscovery = async () => {
    onShowToast("🤖 Connecting to AI vendor agent...", "info");
    setLoadingDiscovery(true); // 🔥 NEW

    try {
      const response = await fetch(
        "https://your-n8n-domain/webhook/vendor-discovery", // 🔥 CHANGE THIS
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            category: categoryFilter || "IT Equipment", // 🔥 UPDATED
            location: "India", // 🔥 Add default or make dynamic
            search: searchTerm,
          }),
        }
      );

      const data = await response.json();

      // -----------------------------------------
      // 🔥 MERGE AI VENDORS + STATIC VENDORS
      // -----------------------------------------
      if (data?.vendors) {
        setVendors((prev) => {
          const combined = [...prev, ...data.vendors];

          // Remove duplicates by name
          return combined.filter(
            (v, i, arr) => i === arr.findIndex((x) => x.name === v.name)
          );
        });

        onShowToast(`✅ Found ${data.vendors.length} AI vendors`, "success");
      } else {
        onShowToast("⚠️ AI returned no vendor data", "warning");
      }
    } catch (error) {
      console.error(error);
      onShowToast("❌ Failed to contact AI vendor workflow", "error");
    } finally {
      setLoadingDiscovery(false); // 🔥 NEW
    }
  };

  // -----------------------------------------
  // 🔥 MESSAGE BUTTON — No change
  // -----------------------------------------
  const handleMessageSelected = () => {
    if (selectedVendors.length === 0) {
      onShowToast("⚠️ Please select at least one vendor", "info");
      return;
    }
    onShowToast(
      `📨 Ready to message ${selectedVendors.length} vendors`,
      "success"
    );
  };

  // -----------------------------------------
  // 🔥 FULL JSX (same UI, only button updated)
  // -----------------------------------------
  return (
    <section className="tab-content">
      <div className="vendors modern-vendors">
        <div className="vendors__header modern-section-header">
          <div>
            <h2>
              <img
                src="https://img.icons8.com/?size=100&id=6GGp079FpE32&format=png&color=000000"
                alt="Vendors"
                style={{
                  width: "30px",
                  height: "30px",
                  marginRight: "10px",
                  verticalAlign: "middle",
                }}
              />
              Vendor Management
            </h2>
            <p className="section-subtitle">
              Discover and manage pre-verified vendors
            </p>
          </div>

          <div className="vendors__actions">
            <button
              className="btn-modern btn-primary"
              onClick={handleDiscovery}
              disabled={loadingDiscovery} // 🔥 NEW
            >
              {loadingDiscovery ? (
                "Searching..."
              ) : (
                <span>🤖 Auto-Discover</span>
              )}
            </button>

            {selectedVendors.length > 0 && (
              <button
                className="btn-modern btn-secondary"
                onClick={handleMessageSelected}
              >
                <img
                  src="https://img.icons8.com/?size=100&id=16713&format=png&color=000000"
                  alt="WhatsApp"
                  style={{
                    width: "18px",
                    height: "18px",
                    marginRight: "8px",
                    verticalAlign: "middle",
                  }}
                />
                Message ({selectedVendors.length})
              </button>
            )}
          </div>
        </div>

        {/* Filters (unchanged) */}
        <div className="vendors__filters modern-filters">
          <div className="filter-group search-group">
            <input
              type="text"
              className="filter-input"
              placeholder="🔍 Search vendors by name or service..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                ✕
              </button>
            )}
          </div>

          <div className="filter-group">
            <select
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="IT Equipment">IT Equipment</option>
              <option value="Office Supplies">Office Supplies</option>
              <option value="Industrial Equipment">Industrial Equipment</option>
              <option value="Eco-Friendly Products">
                Eco-Friendly Products
              </option>
            </select>
          </div>

          <div className="filter-group">
            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="rating">⭐ Highest Rated</option>
              <option value="responseTime">⚡ Fastest Response</option>
              <option value="deals">📊 Most Active</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="vendor-stats">
          <div className="stat-badge">
            Found <strong>{filteredVendors.length}</strong> vendor
            {filteredVendors.length !== 1 ? "s" : ""}
          </div>
          <div className="stat-badge">
            Selected <strong>{selectedVendors.length}</strong> vendor
            {selectedVendors.length !== 1 ? "s" : ""}
          </div>
        </div>

        {/* Vendor Cards */}
        <div className="vendor-grid modern-vendor-grid">
          {filteredVendors.map((vendor, idx) => (
            <div
              key={vendor.id}
              className="vendor-card modern-vendor-card"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className="vendor-header">
                <div>
                  <div className="vendor-name">{vendor.name}</div>
                  <div className="vendor-category">{vendor.category}</div>
                </div>
                <div className="vendor-badges">
                  {vendor.verified && (
                    <span className="vendor-badge">✓ Verified</span>
                  )}
                  <div className="vendor-rating">
                    <span>⭐</span>
                    <span>{vendor.rating}</span>
                  </div>
                </div>
              </div>

              <div className="vendor-services">
                {vendor.services.map((svc, idx) => (
                  <span key={idx} className="service-tag">
                    {svc}
                  </span>
                ))}
              </div>

              <div className="vendor-stats-row">
                <div className="vendor-stat">
                  <div className="vendor-stat-label">📍 Location</div>
                  <div className="vendor-stat-value">{vendor.location}</div>
                </div>
                <div className="vendor-stat">
                  <div className="vendor-stat-label">⚡ Response</div>
                  <div className="vendor-stat-value">{vendor.responseTime}</div>
                </div>
                <div className="vendor-stat">
                  <div className="vendor-stat-label">📊 Deals</div>
                  <div className="vendor-stat-value">{vendor.recentDeals}</div>
                </div>
              </div>

              <div className="vendor-actions">
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedVendors.includes(vendor.id)}
                    onChange={() => toggleVendorSelection(vendor.id)}
                    style={{
                      cursor: "pointer",
                      width: "16px",
                      height: "16px",
                      accentColor: "var(--primary)",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "13px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    Select
                  </span>
                </label>
                <button
                  className="btn-modern"
                  style={{ fontSize: "12px", padding: "8px 12px" }}
                >
                  Details →
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredVendors.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No vendors found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </section>
  );
}
