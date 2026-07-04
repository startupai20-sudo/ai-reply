"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const generateReply = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setReply("");

    try {
      const res = await fetch("/api/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setReply(data.reply || data.error || "No response");
    } catch (err) {
      setReply("Network error. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        padding: 30,
        maxWidth: 750,
        margin: "auto",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ fontSize: 28, fontWeight: "bold" }}>
        AI Sales Reply Assistant
      </h1>

      <p style={{ color: "gray", marginBottom: 20 }}>
        Turn customer messages into high-converting replies
      </p>

      <h3>Customer Message</h3>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Paste customer message here..."
        style={{
          width: "100%",
          height: 150,
          padding: 12,
          fontSize: 14,
          border: "1px solid #ddd",
          borderRadius: 8,
        }}
      />

      <button
        onClick={generateReply}
        disabled={loading}
        style={{
          marginTop: 15,
          padding: 14,
          width: "100%",
          background: loading ? "#444" : "black",
          color: "white",
          borderRadius: 8,
          cursor: "pointer",
        }}
      >
        {loading ? "Generating AI Reply..." : "Generate Reply"}
      </button>

      <h3 style={{ marginTop: 30 }}>AI Reply</h3>

      <div
        style={{
          padding: 15,
          background: "#f5f5f5",
          minHeight: 100,
          borderRadius: 8,
          whiteSpace: "pre-wrap",
        }}
      >
        {reply}
      </div>

      {reply && (
        <button
          onClick={() => navigator.clipboard.writeText(reply)}
          style={{
            marginTop: 10,
            padding: 12,
            width: "100%",
            background: "#666",
            color: "white",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Copy Reply
        </button>
      )}
    </div>
  );
}