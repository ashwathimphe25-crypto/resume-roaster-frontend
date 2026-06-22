import React, { useState } from "react";
import api from "../api";

const Roaster = () => {
  const [resumeText, setResumeText] = useState("");
  const [roast, setRoast] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setRoast("");

    try {
      const response = await api.post("/api/roast", { resumeText });
      setRoast(response.data.roast);
    } catch (err) {
      setError(
        err?.response?.data?.error || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: "700px",
      margin: "40px auto",
      padding: "30px",
      fontFamily: "Arial, sans-serif",
    }}>

      {/* Section 1 - Header */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>🔥 Resume Roaster</h1>
        <p style={{ color: "#666", fontSize: "16px" }}>
          Paste your resume below and get a brutally honest (and funny) review powered by AI.
        </p>
      </div>

      {/* Section 2 - Input */}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", fontWeight: "bold", marginBottom: "8px" }}>
            Your Resume Text
          </label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your full resume here (minimum 200 characters)..."
            required
            rows={12}
            style={{
              width: "100%",
              padding: "12px",
              boxSizing: "border-box",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "14px",
              resize: "vertical",
            }}
          />
          <p style={{ fontSize: "12px", color: "#999", marginTop: "4px" }}>
            {resumeText.length} characters {resumeText.length < 200 ? `(need ${200 - resumeText.length} more)` : "✓"}
          </p>
        </div>

        {error && (
          <p style={{ color: "red", fontWeight: "bold", fontSize: "14px", marginBottom: "15px" }}>
            ⚠️ {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || resumeText.length < 200}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: loading || resumeText.length < 200 ? "#aaa" : "#e74c3c",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: loading || resumeText.length < 200 ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Roasting... 🔥" : "Roast My Resume 🔥"}
        </button>
      </form>

      {/* Section 3 - Result */}
      {roast && (
        <div style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#fff8f0",
          border: "2px solid #e74c3c",
          borderRadius: "8px",
        }}>
          <h2 style={{ color: "#e74c3c", marginBottom: "15px" }}>🔥 The Roast</h2>
          <p style={{
            whiteSpace: "pre-wrap",
            lineHeight: "1.7",
            fontSize: "15px",
            color: "#333",
          }}>
            {roast}
          </p>
        </div>
      )}
    </div>
  );
};

export default Roaster;