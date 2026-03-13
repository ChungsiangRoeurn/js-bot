import { bot } from "../bot.js";

export function registerStart() {
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const name = msg.from.first_name;

    bot.sendMessage(chatId, `Hello ${name}! 👋 Welcome to my bot.`);
    bot.sendMessage(chatId, "Choose an option:", {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🤖 Ask AI", callback_data: "ask_ai" }],
          [{ text: "ℹ️ About", callback_data: "about" }],
        ],
      },
    });
  });
}
