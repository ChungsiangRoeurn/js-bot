import { bot } from "../bot.js";
import { askAI } from "../../services/ai-service.js";

export function registerMessageHandler() {
  bot.on("callback_query", async (query) => {
    const chatId = query.message.chat.id;
    bot.answerCallbackQuery(query.id);

    if (query.data === "about") {
      bot.sendMessage(chatId, "This bot was built by Chungsiang.");
    }

    if (query.data === "ask_ai") {
      bot.sendMessage(chatId, "Send me a question and I will ask AI.");
    }
  });

  bot.on("message", async (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;
    const name = msg.from.first_name || msg.from.username || "there";

    if (!text || text.startsWith("/")) return;

    await bot.sendChatAction(chatId, "typing");

    const waitingMessage = await bot.sendMessage(
      chatId,
      `ជម្រាបសួរបង ${name}! 🙏\nសូមរង់ចាំបន្តិច ខ្ញុំកំពុងតែរៀបចំចម្លើយសម្រាប់បង...`,
    );

    try {
      const aiResponse = await askAI(text);

      // Send AI response as new message
      await bot.sendMessage(chatId, aiResponse);
    } catch (error) {
      console.error("AI Error:", error.response?.data || error.message);
      bot.sendMessage(chatId, "Sorry, AI couldn't respond.");
    }
  });
}
