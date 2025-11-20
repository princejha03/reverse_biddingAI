import React, { useState } from "react";

export default function Procurement({ onShowToast }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    quantity: "",
    budget: "",
    description: "",
    deadline: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      formData.title &&
      formData.category &&
      formData.quantity &&
      formData.budget &&
      formData.deadline
    ) {
      onShowToast("✅ Procurement request created successfully!", "success");
      setFormData({
        title: "",
        category: "",
        quantity: "",
        budget: "",
        description: "",
        deadline: "",
      });
    } else {
      onShowToast("⚠️ Please fill all required fields", "error");
    }
  };

  return (
    <section className="tab-content">
      <div className="procurement modern-procurement">
        <div className="procurement__header modern-section-header">
          <div>
            <h2>
              <img
                src="https://img.icons8.com/?size=100&id=33313&format=png&color=000000"
                alt="Procurement"
                style={{
                  width: "30px",
                  height: "30px",
                  marginRight: "10px",
                  verticalAlign: "middle",
                }}
              />
              Create New Procurement Request
            </h2>
            <p className="section-subtitle">
              Fill in the details below to start the vendor discovery and
              bidding process
            </p>
          </div>
        </div>

        <div className="procurement-container">
          <div className="procurement-form-card modern-card">
            <form className="modern-form" onSubmit={handleSubmit}>
              <div className="form-row-grid">
                <div className="form-group">
                  <label className="form-label">Product/Service Name *</label>
                  <input
                    type="text"
                    className="modern-input"
                    name="title"
                    placeholder="e.g., Office Laptops"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select
                    className="modern-input"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="IT Equipment">IT Equipment</option>
                    <option value="Office Supplies">Office Supplies</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Industrial Equipment">
                      Industrial Equipment
                    </option>
                    <option value="Eco-Friendly Products">
                      Eco-Friendly Products
                    </option>
                  </select>
                </div>
              </div>

              <div className="form-row-grid">
                <div className="form-group">
                  <label className="form-label">Quantity *</label>
                  <input
                    type="number"
                    className="modern-input"
                    name="quantity"
                    placeholder="50"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Budget Range *</label>
                  <input
                    type="text"
                    className="modern-input"
                    name="budget"
                    placeholder="₹25,00,000"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Specifications</label>
                <textarea
                  className="modern-input"
                  name="description"
                  rows="4"
                  placeholder="Detailed specifications and requirements..."
                  value={formData.description}
                  onChange={handleChange}
                  style={{ resize: "vertical" }}
                ></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">Deadline *</label>
                <input
                  type="date"
                  className="modern-input"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  required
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
                <span>🤖</span> Launch AI Vendor Discovery
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
