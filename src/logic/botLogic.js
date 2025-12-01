export const responses = {
  hello: () => ({
    text: "Hello! How can I help you?",
    sender: "bot",
  }),

  date: () => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-GB");
    const formattedTime = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return {
      text: `Today's date is ${formattedDate} and the time is ${formattedTime}`,
      sender: "bot",
    };
  },

  coin: () => ({
    text: `You flipped a ${Math.random() < 0.5 ? "tail" : "head"}`,
    sender: "bot",
  }),

  dice: () => ({
    text: `You rolled a ${Math.floor(Math.random() * 6) + 1}`,
    sender: "bot",
  }),

  location: async () => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve({
          text: "Your device does not support location.",
          sender: "bot",
        });
      }

      navigator.geolocation.getCurrentPosition(
        async ({ coords }) => {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`
          );

          const data = await res.json();
          resolve({
            text: `You are in ${data.address.city || data.address.town}, ${
              data.address.state
            }, ${data.address.country}.`,
            sender: "bot",
          });
        },
        () => {
          resolve({
            text: "I couldn't get your location 😔",
            sender: "bot",
          });
        }
      );
    });
  },
};

// export function handleBotResponse(message) {
//   let botResponse;
//   if (message.text.includes("hello") || message.text.includes("hey")) {
//     botResponse = {
//       text: "Hello! How can help you",
//       sender: "bot",
//     };
//     return botResponse;
//   }

//   if (message.text.includes("date")) {
//     const today = new Date();
//     const [year, month, day] = today.toISOString().split("T")[0].split("-");
//     const [hour, minute, _] = today.toISOString().split("T")[1].split(".")[0];
//     const formattedDate = `${day}-${month}-${year}`;
//     const formattedTime = `${hour}:${minute}`;

//     botResponse = {
//       text: `Today's date is ${formattedDate} and the time is ${formattedTime}`,
//       sender: "bot",
//     };
//     return botResponse;
//   }

//   if (message.text.includes("coin")) {
//     let result;
//     const flip = Math.floor(Math.random() * 10) + 1;
//     if (flip >= 1 && flip <= 5) {
//       result = "tail";
//     } else if (flip > 5 && flip <= 10) {
//       result = "head";
//     }

//     botResponse = {
//       text: `You fliped a ${result}`,
//       sender: "bot",
//     };
//     return botResponse;
//   }

//   if (message.text.includes("dice")) {
//     const roll = Math.floor(Math.random() * 6) + 1;
//     let result;
//     if (roll === 1) result = 1;
//     if (roll === 2) result = 2;
//     if (roll === 3) result = 3;
//     if (roll === 4) result = 4;
//     if (roll === 5) result = 5;
//     if (roll === 6) result = 6;

//     botResponse = {
//       text: `You rolled a ${result}`,
//       sender: "bot",
//     };
//     return botResponse;
//   }

//   if (message.text.includes("location")) {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           const { latitude, longitude } = position.coords;

//           const response = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
//           );
//           const data = await response.json();

//           const country = data.address.country;
//           const state = data.address.state;
//           const city = data.address.city || data.address.town;

//           const botResponse = {
//             text: `You are in ${city}, ${state}, ${country}.`,
//             sender: "bot",
//           };

//           return botResponse;
//         },
//         (error) => {
//           const botResponse = {
//             text: "I couldn't get your location 😔",
//             sender: "bot",
//           };
//           console.log(error);
//           return botResponse;
//         }
//       );
//     }
//   }
// }
