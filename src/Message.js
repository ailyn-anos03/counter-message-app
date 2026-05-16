import React, { useState } from "react";

function Message() {
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setMessage(event.target.value);
  };

  return (
    <div className="card">
      <h2>Message Input</h2>

      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={handleChange}
      />

      <p className="display-message">Message: {message}</p>
    </div>
  );
}

export default Message;