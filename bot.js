import TelegramBot from "node-telegram-bot-api";

const token = "ТОКЕН_ТВОЕГО_БОТА";
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Открывай кухню Хозяйки ❤️", {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "Перейти к Хозяйке",
            web_app: { url: "https://ТВОЙ_САЙТ/index.html" }
          }
        ]
      ]
    }
  });
});
