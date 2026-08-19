import { useEffect, useRef } from "react";
import Message from "./Message";

function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="chat-window" aria-live="polite">
      {messages.map((message, index) => (
        <Message key={`${message.role}-${index}`} message={message} />
      ))}

      {loading && (
        <div className="message-row assistant-row">
          <div className="avatar">AI</div>
          <div className="message assistant-message typing">
            <span></span><span></span><span></span>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

export default ChatWindow;