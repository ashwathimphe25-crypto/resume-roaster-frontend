import { useState, useEffect } from "react";
import api from "./api";

export default function App() {
  const [resumeText, setResumeText] = useState("");
  const [roast, setRoast] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  const charCount = resumeText.length;
  const isReady = charCount >= 200;

  const handleRoast = async () => {
    setLoading(true);
    setError("");
    setRoast("");
    setVisible(false);

    try {
      const response = await api.post("/api/roast", { resumeText });
      setRoast(response.data.roast);
      setTimeout(() => setVisible(true), 50); // trigger fade-in
    } catch (err) {
      setError(
        err?.response?.data?.error || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Inter:wght@400;500&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        body {
          background: #0f0f0f;
          color: #f0f0f0;
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
        }

        .fade-in {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.5s ease, transform 0.5s ease;
        }

        .fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }

        textarea:focus {
          outline: none;
          border-color: #ff5c00 !important;
          box-shadow: 0 0 0 3px rgba(255, 92, 0, 0.15);
        }

        button:hover:not(:disabled) {
          background: #e05000 !important;
          transform: translateY(-1px);
        }

        button:active:not(:disabled) {
          transform: translateY(0);
        }

        button {
          transition: background 0.2s ease, transform 0.15s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .fade-in { transition: none; }
          button { transition: none; }
        }
      `}</style>

      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px 80px" }}>

        {/* ── SECTION 1: HERO ── */}
        <div style={{ textAlign: "center", padding: "80px 0 60px" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔥</div>

          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(36px, 6vw, 56px)",
            fontWeight: "700",
            letterSpacing: "-1.5px",
            lineHeight: "1.1",
            marginBottom: "16px",
          }}>
            Resume{" "}
            <span style={{ color: "#ff5c00" }}>Roaster</span>
          </h1>

          <p style={{
            fontSize: "18px",
            color: "#888",
            fontWeight: "500",
            marginBottom: "10px",
            letterSpacing: "-0.2px",
          }}>
            Brutally honest. Actually useful.
          </p>

          <p style={{
            fontSize: "15px",
            color: "#555",
            maxWidth: "420px",
            margin: "0 auto",
            lineHeight: "1.7",
          }}>
            Paste your resume and our AI will roast it with the kind of feedback
            your friends are too polite to give — plus 3 real fixes you can act on today.
          </p>
        </div>

        {/* ── SECTION 2: INPUT CARD ── */}
        <div style={{
          background: "#1a1a1a",
          border: "1px solid #2a2a2a",
          borderRadius: "16px",
          padding: "32px",
        }}>
          <label style={{
            display: "block",
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: "600",
            fontSize: "14px",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            color: "#888",
            marginBottom: "12px",
          }}>
            Your Resume
          </label>

          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your full resume here — work experience, skills, education, the whole thing..."
            rows={14}
            style={{
              width: "100%",
              background: "#111",
              border: "1px solid #2e2e2e",
              borderRadius: "10px",
              padding: "16px",
              color: "#f0f0f0",
              fontSize: "14px",
              lineHeight: "1.7",
              resize: "vertical",
              fontFamily: "'Inter', sans-serif",
            }}
          />

          {/* Character counter */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "10px",
            marginBottom: "20px",
          }}>
            <span style={{ fontSize: "13px", color: isReady ? "#4caf50" : "#666" }}>
              {isReady
                ? `✓ ${charCount} characters — ready to roast`
                : `${charCount} / 200 characters minimum`}
            </span>
            {!isReady && charCount > 0 && (
              <span style={{ fontSize: "13px", color: "#555" }}>
                {200 - charCount} more to go
              </span>
            )}
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: "#2a1010",
              border: "1px solid #5a1a1a",
              borderRadius: "8px",
              padding: "12px 16px",
              marginBottom: "16px",
              fontSize: "14px",
              color: "#ff6b6b",
            }}>
              ⚠️ {error}
            </div>
          )}

          {/* Submit button */}
          <button
            onClick={handleRoast}
            disabled={loading || !isReady}
            style={{
              width: "100%",
              padding: "16px",
              background: loading || !isReady ? "#2a2a2a" : "#ff5c00",
              color: loading || !isReady ? "#555" : "#fff",
              border: "none",
              borderRadius: "10px",
              fontSize: "16px",
              fontWeight: "700",
              fontFamily: "'Space Grotesk', sans-serif",
              cursor: loading || !isReady ? "not-allowed" : "pointer",
              letterSpacing: "-0.2px",
            }}
          >
            {loading ? "Roasting your resume... 🔥" : "Roast My Resume 🔥"}
          </button>
        </div>

        {/* ── SECTION 3: RESULTS ── */}
        {roast && (
          <div className={`fade-in ${visible ? "visible" : ""}`} style={{
            marginTop: "32px",
            background: "#1a1a1a",
            border: "1px solid #2e2e2e",
            borderLeft: "4px solid #ff5c00",
            borderRadius: "16px",
            padding: "32px",
          }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "20px",
            }}>
              <span style={{ fontSize: "24px" }}>🔥</span>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: "700",
                fontSize: "20px",
                color: "#ff5c00",
              }}>
                The Roast
              </h2>
            </div>

            <p style={{
              fontSize: "15px",
              lineHeight: "1.85",
              color: "#ccc",
              whiteSpace: "pre-wrap",
            }}>
              {roast}
            </p>

            <button
              onClick={() => { setRoast(""); setResumeText(""); setVisible(false); }}
              style={{
                marginTop: "24px",
                background: "transparent",
                border: "1px solid #2e2e2e",
                borderRadius: "8px",
                color: "#666",
                padding: "10px 20px",
                fontSize: "13px",
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              Start over
            </button>
          </div>
        )}

      </div>
    </>
  );
}
