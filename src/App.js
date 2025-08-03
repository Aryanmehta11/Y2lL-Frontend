import React, { useState } from "react";
import axios from "axios";

function App() {
  const [link, setLink] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    const videoId = link.split("v=")[1]?.split("&")[0];
    if (!videoId) return alert("Enter valid YouTube link");

    setLoading(true);
    try {
      const res = await axios.get("http://127.0.0.1:8000/generate-post/", {
         params: { video_id: videoId },
      });
      console.log("FULL RESPONSE:", res);
      setResult(res.data)
    } catch {
      alert("Failed to fetch data");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>YouTube to LinkedIn Generator</h2>
      <input
        type="text"
        placeholder="Enter YouTube video link"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 10 }}
      />
      <button onClick={handleClick} disabled={loading}>
        {loading ? "Generating..." : "Generate Post"}
      </button>

      {result && (
  <div style={{ marginTop: 20, fontFamily: 'sans-serif', lineHeight: '1.6', color: '#333' }}>
    <h3 style={{ marginBottom: 10 }}>🔹 Bullet Points:</h3>
    <div
      style={{
        backgroundColor: '#f9f9f9',
        padding: '12px 16px',
        borderRadius: '8px',
        whiteSpace: 'pre-wrap',
      }}
      dangerouslySetInnerHTML={{ __html: result.bullet_points }}
    />

    <h3 style={{ marginTop: 30, marginBottom: 10 }}>💼 LinkedIn Post:</h3>
    <div
      style={{
        backgroundColor: '#f1f5f9',
        padding: '12px 16px',
        borderRadius: '8px',
        whiteSpace: 'pre-wrap',
      }}
    >
      {result.linkedin_post}
    </div>
  </div>
)}

    </div>
  );
}

export default App;
