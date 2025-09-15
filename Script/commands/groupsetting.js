/install groupsetting.js const fs = require("fs");
const path = __dirname + "/groupLock.json";

module.exports.config = {
  name: "groupsetting",
  version: "3.2.0",
  hasPermssion: 1, // Only admins can run
  credits: "Raj",
  description: "Lock/Unlock group (only admins can chat when locked)",
  commandCategory: "Box",
  usages: "groupsetting [on/off]",
  cooldowns: 0
};

// Ensure JSON exists
function loadData() {
  if (!fs.existsSync(path)) fs.writeFileSync(path, JSON.stringify({}));
  let data = JSON.parse(fs.readFileSync(path));
  return data;
}

function saveData(data) {
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
}

// Command to lock/unlock
module.exports.run = async function({ api, event, args }) {
  let data = loadData();
  let threadID = event.threadID;

  if (!args[0]) return api.sendMessage("❌ Use: groupsetting on/off", threadID);

  let state = args[0].toLowerCase();
  if (state === "off") {
    data[threadID] = true; // locked
    saveData(data);
    return api.sendMessage("🔒 Group Locked! এখন শুধু অ্যাডমিনরা মেসেজ দিতে পারবে।", threadID);
  } else if (state === "on") {
    data[threadID] = false; // unlocked
    saveData(data);
    return api.sendMessage("🔓 Group Unlocked! এখন সবাই মেসেজ দিতে পারবে।", threadID);
  } else {
    return api.sendMessage("❌ Invalid option! Use: groupsetting on/off", threadID);
  }
};

// Event handler to block non-admin messages
module.exports.handleEvent = async function({ api, event }) {
  if (!event.messageID) return; // Skip non-message events

  let data = loadData();
  let threadID = event.threadID;

  if (data[threadID] !== true) return; // Not locked

  // Skip bot's own messages
  if (event.senderID === api.getCurrentUserID()) return;

  try {
    let threadInfo = await api.getThreadInfo(threadID);
    let adminIDs = threadInfo.adminIDs.map(e => e.id);

    if (!adminIDs.includes(event.senderID)) {
      await api.unsendMessage(event.messageID);
      console.log(`🛡️ Deleted non-admin message from ${event.senderID} in ${threadID}`);

      // Send warning message (optional)
      api.sendMessage(`⚠️ @${event.senderID}, group locked! Only admins can send messages.`, threadID, null, {
        mentions: [{ tag: `@${event.senderID}`, id: event.senderID }]
      });
    }
  } catch (err) {
    console.error("❌ Group lock error:", err);
  }
};
