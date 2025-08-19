export default function ChatWindow({ messages }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 6,
        padding: 10,
        height: 300,
        overflowY: "auto",
        background: "#fafafa"
      }}
    >
      {messages.map((m, i) => (
        <div key={i} style={{ textAlign: m.role === "user" ? "right" : "left", margin: "5px 0" }}>
          <span
            style={{
              display: "inline-block",
              padding: "6px 10px",
              borderRadius: 12,
              background: m.role === "user" ? "#000" : "#eee",
              color: m.role === "user" ? "#fff" : "#000"
            }}
          >
            {m.text}
          </span>
        </div>
      ))}
    </div>
  );
}
