const axios = require("axios");
const request = require("request");
const fs = require("fs-extra");
const moment = require("moment-timezone");

module.exports.config = {
    name: "admin",
    version: "1.0.0",
    hasPermssion: 0,
    credits: "ULLASH", //don't change my credit 
    description: "Show Owner Info",
    commandCategory: "info",
    usages: "",
    cooldowns: 5
};

module.exports.run = async function({ api, event }) {
    var time = moment().tz("Asia/Dhaka").format("DD/MM/YYYY hh:mm:ss A");

    var callback = () => api.sendMessage({
        body: `
┣━━━━━━━━━━━━━━━┫
┃  🔰🌟 𝗔𝗗𝗠𝗜𝗡🌟🔰      
┣━━━━━━━━━━━━━━━┫
┃ 👤 𝐍𝐚𝐦𝐞        :  𝐉𝐔𝐖𝐄𝐋
┣━━━━━━━━━━━━━━━┫
┃ 🚹 𝐆𝐞𝐧𝐝𝐞𝐫     :  𝐌𝐀𝐋𝐄
┣━━━━━━━━━━━━━━━┫
┃💰𝐖𝐨𝐫𝐤 :𝐂𝐎𝐍𝐓𝐑𝐀𝐂𝐓𝐈𝐎𝐍
┣━━━━━━━━━━━━━━━┫
┃❤️ 𝐑𝐞𝐥𝐚𝐭𝐢𝐨𝐧  : 𝐒𝐈𝐍𝐆𝐄𝐋😐
┣━━━━━━━━━━━━━━━┫
┃🎂 𝐀𝐠𝐞           : 20+
┣━━━━━━━━━━━━━━━┫
┃ 🩸𝐁𝐥𝐨𝐝          : 𝐀+ 
┣━━━━━━━━━━━━━━━┫
┃ 🎂𝐁𝐢𝐫𝐭𝐡𝐝𝐚𝐲   : 𝐀𝐏𝐈𝐑𝐋 24
┣━━━━━━━━━━━━━━━┫
┃ 🕌 𝐑𝐞𝐥𝐢𝐠𝐢𝐨𝐧   : 𝐈𝐒𝐋𝐀𝐌
┣━━━━━━━━━━━━━━━┫
┃ 🏡 𝐀𝐝𝐝𝐫𝐞𝐬𝐬   :𝐑𝐀𝐍𝐆𝐏𝐔𝐑 
┣━━━━━━━━━━━━━━━┫
┃ 🎭 𝐓𝐢𝐤𝐭𝐨𝐤  : mrjuwel2025
┣━━━━━━━━━━━━━━━┫
┃ 📢 𝐓𝐞𝐥𝐞𝐠𝐫𝐚𝐦 : mrjuwel2025
┣━━━━━━━━━━━━━━━┫
┃ 🌐 𝐅𝐚𝐜𝐞𝐛𝐨𝐨𝐤 : facebook.com/mrjuwel2025
┣━━━━━━━━━━━━━━━┫
┃ 🕒 𝐔𝐩𝐝𝐚𝐭𝐞𝐝 𝐓𝐢𝐦𝐞:  ${time}
┗━━━━━━━━━━━━━━━┛
        `,
        attachment: fs.createReadStream(__dirname + "/cache/1.png")
    }, event.threadID, () => fs.unlinkSync(__dirname + "/cache/1.png"));
  
    return request(encodeURI(`https://graph.facebook.com/100000478146113/picture?height=720&width=720&access_token=6628568379%7Cc1e620fa708a1d5696fb991c1bde5662`))
        .pipe(fs.createWriteStream(__dirname + '/cache/1.png'))
        .on('close', () => callback());
};
