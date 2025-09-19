const fs = require("fs");
const path = require("path");

module.exports.config = {
  name: "autoreply",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "Tamim Khan", // ক্রেডিট চেঞ্জ করলে ফাইল অফ করে দিবো 
  description: "Universal no-prefix auto reply system",
  commandCategory: "no prefix",
  usages: "auto",
  cooldowns: 0
};

// এখানে সব trigger word এবং reply message যোগ করো
const replies = [
  {
    triggers: ["fuck", "fuck you", "pakyu", "pak you", "pak u", "pak yu"],
    message: {
      body: "F you too",
      attachment: fs.existsSync(path.join(__dirname, "noprefix", "fuck.gif"))
        ? fs.createReadStream(path.join(__dirname, "noprefix", "fuck.gif"))
        : null
    }
  },
  {
    triggers: ["gali", "গালি", "bokachoda"],
    message: { body: "😡 দোস্ত, গালি দিস না!" }
  },
  {
    triggers: ["night", "good night", "gn"],
    message: { body: "🌙 শুভ রাত্রি!" }
  },
  {
    triggers: ["morning", "good morning", "gm"],
    message: { body: "☀️ শুভ সকাল!" }
  },
  {
    triggers: ["love you", "i love you"],
    message: { body: "❤️ আমিও তোমাকে ভালোবাসি!" }
  }
];

module.exports.handleEvent = function ({ api, event }) {
  const { threadID, messageID, body } = event;
  if (!body) return;

  const lowerBody = body.toLowerCase();

  for (const reply of replies) {
    if (reply.triggers.some(trigger => lowerBody.startsWith(trigger.toLowerCase()))) {
      api.sendMessage(reply.message, threadID, messageID);
      break;
    }
  }
};

module.exports.run = function () {};
