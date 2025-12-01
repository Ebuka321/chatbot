import { useState } from "react";

export default function Form({ addMessage }) {
  const [message, setMessage] = useState({ text: "", sender: "user" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMessage((prevMessage) => ({ ...prevMessage, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.text.trim()) return alert("invalid input!");
    addMessage(message);

    setMessage({ text: "", sender: "user" });
  };

  return (
    <form>
      <input
        type="text"
        value={message.text}
        name="text"
        onChange={handleChange}
        placeholder="send message to chat bot"
      />
      <button type="submit" onClick={handleSubmit}>
        Send
      </button>
    </form>
  );
}
