import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import Form from "./components/Form";
import { handleBotResponse } from "./logic/handleBotResponses";

export default function App() {
  const [messages, setMessages] = useState([]);
  const addMessage = async (newMessage) => {
    // 1️⃣ Show user message immediately
    setMessages((prev) => [...prev, newMessage]);

    // 2️⃣ Generate bot response (can take time)
    const botResponse = await handleBotResponse(newMessage);

    // 3️⃣ Display bot response AFTER it is ready
    if (botResponse) {
      setMessages((prev) => [...prev, botResponse]);
    }
  };

  return (
    <div>
      <Form addMessage={addMessage} />
      <ChatWindow messages={messages} />
    </div>
  );
}
