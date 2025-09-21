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
    triggers: ["আবাল", "দুধ", "মাদারচোদ", "চুদি", "মাগি", "কার বাল", "তোমার বাল", " তোর বাল", "চোকাচোদা", "চুদবো", "চুদানির পোলা", "মাং", "সাউয়া", "তোর সাউয়া", "মাংগের বেডি", "মাংগের গুপ", "বালের গুপ", "গিটার বাজাও", "জাও গিটার বাজাও", "হাত মারবে", "হাত মারবো", "হাত মারো", "হাত মাড়ি", "হাত মারতে জাবে", "গিটার বাজাবো", "পুটকি", "রেন্ডির ছেলে", "রেন্ডি মেয়ে", "রেন্ডি", "এডমিন এর বাল","সাউয়ার গুপ", "মাংগের গুপ", "আবাল নাকি", "তুই আবাল নাকি", "তুমি আবাল নাকি", "না তুই আবাল"],
    message: { body: "শুন😤এটা ভদ্র🤗ছেলে মেয়েদের  আড্ডা গুপ এখানে পিল্জ »>18+🔞«<কথা বলিস না🤬 পিল্জ  এটা গালি »গুপ« না যে তুই😤🔪 গালি দিবি 😡😡😡তারে গালি দেওয়ার হলে ইনবক্সে গিয়ে গালি দে গুপে পিল্জ গালি দিয়ে নিজের 😒সম্মান 👈কমাস😐 না facebook.com/mrjuwel2025" }
  },
    {
    triggers: ["বট জামাই দেও", " বেবি জামাই দোও", "জামাই দে", "জামাই"," আমার জামাই লাগবে"],
    message: { body: "আমার বস জুয়েল“কে নিয়ে নাও🤫🤌বেপি বস এর 🙊🤌আইডি facebook.com/mrjuwel2025" }
  },
  {
    triggers: ["বট জামাই দে", "জামাই দেও", "জামাই দাও"],
    message: { body: "নে🤌 আমার বস জুয়েল কে দিয়ে দিলাম😒 ইনবক্সে নক দিয়ে 👩‍👩‍👦সংসার কর যা 🫣🙊 facebook.com/mrjuwel2025" }
  },
  {
    triggers: ["বট জামাই খুঁজে দাও", "জামাই খুঁজে দেও", "জামাই খুঁজে দাও", " আমার জামাই খুঁজে দাও"],
    message: { body: "জামাই খোঁজ🧐 লাগবে না বেপি আমার বস জুয়েল আছেতো 😝তারে জামাই বানাই নেও🤭🫣 বস এর আইডি facebook.com/mrjuwel2025" }
  },
  {
    triggers: ["বট আমার জামাই কে", "আমার জামাই কে", "আমার জামাই কেকানো"],
    message: { body: "আমার বস 😏জুয়েল তোমার জামাই বেপি🙊🤭 facebook.com/mrjuwel2025" }
  }
  {
    triggers: ["জুয়েল ভাইয়া", "জুয়েল কই", "জুয়েল আছো", " জুয়েল"],
    message: { body: "জুয়েল বস হয় তো এখন বিজি আছে 😐বসকে কিছু বলার থাকলে বসের ইনবক্সে বলে রাখো বস ফ্রী হলে রিপ্লাই দিবে প্রিয়😚😇😘 facebook.com/mrjuwel2025" }
  },
  {
    triggers: ["বট পাগল হইছে", "পাগল বট", "বট পাগল"],
    message: { body: "হুম প্রিয় তোমাকে না পেয়ে🥹 আমি পাগল হয়ে গেছি facebook.com/mrjuwel2025" }
  },
  {
    triggers: ["fuck", "fucking", "motherfucker", "mother fucker", "mf","fucker", "bitch", "bitch", "slut", "whore", "asshole", "bastard", "dick", "chdi","retard", "pussy", "cunt","gay", "lesbian", "xodi", "nigga", "nigger", "cock", "jerk", "wanker", "porn", "sucker", "bollocks", "bloodyhell", "xoda", "bullshit", "voda", "douche", "douchebag", "moron","hada", "scumbag", "Head", "prick", "fag", "faggot"],
    message: { body: "শুন😤এটা ভদ্র🤗ছেলে মেয়েদের  আড্ডা গুপ এখানে পিল্জ »>18+🔞«<কথা বলিস না🤬 পিল্জ  এটা গালি »গুপ না যে তুই😤🔪 গালি দিবি😡😡তারে গালি দেওয়ার হলে ইনবক্সে গিয়ে গালি দে গুপে পিল্জ গালি দিয়ে নিজের 😒সম্মান 👈কমাস😐 না facebook.com/mrjuwel2025" }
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
