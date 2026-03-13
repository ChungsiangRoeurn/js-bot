import TelegramBot from "node-telegram-bot-api";

const token = "8672792945:AAHEiAZe6uET-3-JWpsrj1h2Z_mo6CkTLmQ";

const bot = new TelegramBot(token, { polling: true });

// Start command
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;

  const message = `
👋 Welcome!

Here are things you can do:

/help - Show all commands
/about - About this bot
/weather - Check weather
/joke - Get a random joke
`;

  bot.sendMessage(chatId, message);
});

// message listener
bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // ignore commands
  if (text.startsWith("/")) return;

  bot.sendMessage(chatId, `You said: ${text}`);
});
