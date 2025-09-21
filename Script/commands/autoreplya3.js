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
    triggers: ["রিয়া", "রিয়া আছো", "রিয়া কই", "Riya", "Riya koy", "Riya acho"],
    message: {
      body: "𝗔𝗰𝗵𝗶 😘𝗝𝗮𝗻𝗻 𝗕𝗹𝗼 𝗸𝗶🥰 𝗯𝗼𝗹𝗯𝗮",
      attachment: fs.existsSync(path.join(__dirname, "noprefix", "fuck.gif"))
        ? fs.createReadStream(path.join(__dirname, "noprefix", "fuck.gif"))
        : null
    }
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
