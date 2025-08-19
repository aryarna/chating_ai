const moods = [
  { key: "heartbreak", label: "Heartbreak" },
  { key: "alone", label: "Alone" },
  { key: "motivational", label: "Motivational" },
  { key: "friendly", label: "Friendly" }
];

export default function MoodSelector({ value, onChange }) {
  return (
    <div style={{ display: "flex", gap: 10, margin: "10px 0" }}>
      {moods.map((m) => (
        <button
          key={m.key}
          onClick={() => onChange(m.key)}
          style={{
            padding: "6px 12px",
            border: value === m.key ? "2px solid black" : "1px solid gray",
            borderRadius: 6
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
