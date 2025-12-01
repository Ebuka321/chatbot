import userImage from "./../assets/user.png";
import botImage from "./../assets/robot.png";

export default function MessageBubble({ message }) {
  return (
    <div className={message.sender === "user" ? "user-bubble" : "bot-bubble"}>
      <img
        src={message.sender === "user" ? userImage : botImage}
        alt="image"
        className={message.sender === "user" ? "user-image" : "bot-image"}
      />
      <p className="message">{message.text}</p>
    </div>
  );
}
