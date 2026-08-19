import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import InputBox from "./components/InputBox";

const API_URL = "http://127.0.0.1:8000";

const initialMessages = [
  {
    role: "assistant",
    content: "Hello! I'm your AI assistant. How can I help you today?"
  }
];

function App() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMessage = { role: "user", content: trimmed };
    const conversation = [...messages, userMessage];

    setMessages(conversation);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history: conversation })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.detail || "The chatbot could not respond.");
      }

      if (!data.response) {
        throw new Error("The server returned an unexpected response.");
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.response }
      ]);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Could not connect to the backend. Make sure FastAPI is running."
          : err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages(initialMessages);
    setInput("");
    setError("");
  };

  return (
    <main className="app">
      <section className="chat-card">
        <header className="chat-header">
          <div>
            <p className="eyebrow">AI ASSISTANT</p>
            <h1>Mini AI Chatbot</h1>
          </div>
          <button className="clear-button" onClick={clearChat} disabled={loading}>
            Clear
          </button>
        </header>

        <ChatWindow messages={messages} loading={loading} />

        {error && <div className="error-message">{error}</div>}

        <InputBox
          value={input}
          onChange={setInput}
          onSend={sendMessage}
          loading={loading}
        />
      </section>
    </main>
  );
}

export default App;