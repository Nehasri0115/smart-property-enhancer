import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    location: "",
    type: "",
    budget: "",
    age: "",
    currentValue: ""
  });

  const [result, setResult] = useState(null);
  const [role, setRole] = useState("user");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateROI = (budget) => {
    const estimatedIncrease = budget * 1.5;
    const roi = ((estimatedIncrease - budget) / budget) * 100;
    return { estimatedIncrease, roi };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let suggestions = [];

    if (formData.budget <= 100000) {
      suggestions = ["Repainting", "LED Lighting Upgrade"];
    } else if (formData.budget <= 300000) {
      suggestions = ["Modular Kitchen", "Bathroom Renovation"];
    } else {
      suggestions = ["Full Interior Renovation", "Exterior Elevation"];
    }

    const roiData = calculateROI(Number(formData.budget));
    const afterValue =
      Number(formData.currentValue) + roiData.estimatedIncrease;

    setResult({
      suggestions,
      estimatedIncrease: roiData.estimatedIncrease,
      roi: roiData.roi,
      afterValue: afterValue
    });
  };

  return (
    <div className="container">
      <h1 className="title">🏠 Smart Property Value Enhancer</h1>

      {/* Role Toggle */}
      <div className="role-toggle">
        <button onClick={() => setRole("user")}>User</button>
        <button onClick={() => setRole("admin")}>Admin</button>
      </div>

      {role === "user" && (
        <>
          <form onSubmit={handleSubmit} className="form">
            <input
              type="number"
              name="currentValue"
              placeholder="Current Property Value (Lakhs)"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              onChange={handleChange}
              required
            />

            <select name="type" onChange={handleChange} required>
              <option value="">Select Property Type</option>
              <option value="Flat">Flat</option>
              <option value="Independent House">
                Independent House
              </option>
            </select>

            <input
              type="number"
              name="budget"
              placeholder="Renovation Budget (Lakhs)"
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="age"
              placeholder="Property Age (Years)"
              onChange={handleChange}
              required
            />

            <button type="submit" className="main-btn">
              Get Recommendations
            </button>
          </form>

          {result && (
            <div className="result">
              <h2>✨ Recommended Improvements</h2>
              <ul>
                {result.suggestions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <h3>Current Value: {formData.currentValue} Lakhs</h3>
              <h3>After Improvements: {result.afterValue} Lakhs</h3>
              <h3>Estimated Increase: {result.estimatedIncrease} Lakhs</h3>
              <h3>ROI: {result.roi.toFixed(2)}%</h3>
            </div>
          )}
        </>
      )}

      {role === "admin" && (
        <div className="admin-panel">
          <h2>🛠 Admin Panel</h2>
          <p>Manage improvement ideas & pricing.</p>
          <ul>
            <li>Update renovation cost database</li>
            <li>Add new improvement strategies</li>
            <li>Monitor user activity</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;