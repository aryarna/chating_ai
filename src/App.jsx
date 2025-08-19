import { useState, useEffect, useRef } from "react";
import ChatWindow from "./components/ChatWindow";
import MoodSelector from "./components/MoodSelector";

export default function App() {
  const [mood, setMood] = useState("friendly");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood, message: userMsg.text }),
      });
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply || "Hmm... kuch galti ho gayi!" },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "⚠️ Server busy hai, thoda baad try karo!" },
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "20px auto", fontFamily: "sans-serif" }}>
      <h1>AI Influencer Chat</h1>
      <MoodSelector value={mood} onChange={setMood} />
      <ChatWindow messages={messages} typing={typing} />
      <div ref={chatEndRef} />

      <div style={{ display: "flex", marginTop: 10 }}>
        <input
          style={{ flex: 1, padding: 8 }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage} style={{ marginLeft: 5, padding: "0 15px" }}>
          Send
        </button>
      </div>
    </div>
  );
}
