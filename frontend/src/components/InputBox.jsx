function InputBox({ value, onChange, onSend, loading }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSend();
    }
  };

  return (
    <div className="input-area">
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your message..."
        rows="1"
        disabled={loading}
        aria-label="Message"
      />
      <button
        className="send-button"
        onClick={onSend}
        disabled={loading || !value.trim()}
      >
        {loading ? "..." : "Send"}
      </button>
    </div>
  );
}

export default InputBox;