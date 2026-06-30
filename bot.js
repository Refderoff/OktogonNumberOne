const TelegramBot = require('node-telegram-bot-api').default;

const token = '8686259190:AAHI_EUypZ_jFtLNAf2_2AZF8Ee6MvE22Yc';

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Привет, октагон!');
});

console.log('Бот запущен и готов к работе!');