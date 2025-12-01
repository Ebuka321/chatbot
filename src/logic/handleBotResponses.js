import { responses } from "./botLogic";

export async function handleBotResponse(messageText) {
  const lower = messageText.text.toLowerCase();

  const response = Object.keys(responses).find((res) => lower.includes(res));

  if (!response) {
    return {
      text: "I don't understand that yet 😅",
      sender: "bot",
    };
  }

  return await responses[response]();
}
