module.exports.config = {
  name: "info",
  version: "1.2.6",
  hasPermssion: 0,
  credits: "Tamim Khan", // don’t change Credit 
  description: "বটের তথ্য দেখায়",
  commandCategory: "For users",
  hide: true,
  usages: "",
  cooldowns: 5,
};

module.exports.run = async function ({ api, event, args, Users, Threads }) {
  const { threadID, mentions } = event;
  const { configPath } = global.client;
  const { ADMINBOT, NDH } = global.config;
  const request = global.nodemodule["request"];
  const fs = global.nodemodule["fs-extra"];
  const moment = require("moment-timezone");

  // কনফিগ ফাইল রিলোড
  delete require.cache[require.resolve(configPath)];
  const config = require(configPath);

  const listAdmin = ADMINBOT || config.ADMINBOT || [];
  const listNDH = NDH || config.NDH || [];

  const PREFIX = config.PREFIX;
  const namebot = config.BOTNAME || "Bot";
  const { commands } = global.client;

  const threadSetting = (await Threads.getData(String(threadID))).data || {};
  const prefix = threadSetting.PREFIX || PREFIX;

  // Bot uptime
  const uptime = process.uptime();
  const hours = Math.floor(uptime / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);
  const seconds = Math.floor(uptime % 60);

  // Admin list message
  let i = 1;
  const msgAdmins = [];
  for (const idAdmin of listAdmin) {
    if (parseInt(idAdmin)) {
      const name = await Users.getNameUser(idAdmin);
      msgAdmins.push(`${i++}/ ${name} - ${idAdmin}`);
    }
  }

  // NDH list message
  const msgNDH = [];
  for (const idNDH of listNDH) {
    if (parseInt(idNDH)) {
      const nameNDH = (await Users.getData(idNDH)).name;
      msgNDH.push(`${i++}/ ${nameNDH} - ${idNDH}`);
    }
  }

  // শুধু তোমার দেওয়া লিঙ্ক
  const links = [
    "https://i.imgur.com/usR7dGe.jpeg"
  ];

  const imagePath = __dirname + "/cache/kensu.jpg";

  const sendMessage = () => {
    const body = `
🍀----আসসালামু আলাইকুম----🍀
┏━━•❅•••❈•••❈•••❅•━━┓
   「 ${namebot} 」
┗━━•❅•••❈•••❈•••❅•━━┛

↓↓_𝗥𝗢𝗕𝗢𝗧 𝗦𝗬𝗦𝗧𝗘𝗠 𝗜𝗡𝗙𝗢_↓↓
» Prefix system: ${PREFIX}
» Prefix box: ${prefix}
» Total Modules: ${commands.size}
» Ping: ${Date.now() - event.timestamp}ms

======「 ADMIN 」 ======
${msgAdmins.join("\n")}

----↓↓ Robot Active Time ↓↓----
${hours} : ${minutes} : ${seconds} second(s)

» Total Users: ${global.data.allUserID.length}
» Total Groups: ${global.data.allThreadID.length}

Thanks for using Me
`;

    api.sendMessage(
      { body, attachment: fs.createReadStream(imagePath) },
      threadID,
      () => fs.unlinkSync(imagePath)
    );
  };

  // Download random image then send message
  request(encodeURI(links[Math.floor(Math.random() * links.length)]))
    .pipe(fs.createWriteStream(imagePath))
    .on("close", () => sendMessage());
};
