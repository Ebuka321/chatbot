import ClipLoader from "react-spinners/ClipLoader";
import MessageBubble from "./MessageBubble";
export default function ChatWindow({ messages, isBotTyping }) {
  return (
    <>
      <div className="chat-window">
        {messages.map((message, index) => (
          <MessageBubble key={index} message={message} />
        ))}
      </div>

      {isBotTyping && (
        <div className="typing-indicator">
          <ClipLoader size={35} color="#4a90e2" />
        </div>
      )}
    </>
  );
}
