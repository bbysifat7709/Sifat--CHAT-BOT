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
    triggers: ["জামাই দে", "জামাই দেও", "জামাই দাও", "আমাকে জামাই দেও"],
    message: { body: "আমার বস জুয়েল দিলাম তারে জামাই বানাই😝🫣 নাও🙅‍♀️ বস এর আইডিতে গুতা দাও🥵 facebook.com/mrjuwel2025" }
  },
  {
    triggers: ["এডমিন ভাইয়া", "জুয়েল কোথায়", "জুয়েল কই বট", "জুয়েল কই গেলো"],
    message: { body: "জুয়েল বস হয় তো এখন বিজি আছে😒বসকে কিছু বলার থাকলে বসের ইনবক্সে বলে রাখো বস ফ্রী হলে রিপ্লাই দিবে প্রিয়😚😇😘 facebook.com/mrjuwel2025" }
  },
  {
    triggers: ["পাগল হইছে বট", "বট পাগল", "বট পাগল হলো নাকি"],
    message: { body: "হুম প্রিয় তোমাকে না পেয়ে🥹 আমি🙁 পাগল হয়ে গেছি😩facebook.com/mrjuwel2025" }
  },
  {
    triggers: ["রিয়া", "রিয়া আছো", "রিয়া কই", "রিয়া নাই", "রিয়া কোথায়", "Riya", "Riya koy", "Riya Kothay"],
    message: { body : "𝗔𝗰𝗵𝗶😘𝗝𝗮𝗻𝗻𝗻 𝗕𝗹𝗼 𝗸𝗶 𝗯𝗼𝗹𝗯𝗮😘🥰" }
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
