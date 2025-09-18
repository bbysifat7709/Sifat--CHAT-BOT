const fs = require("fs");
module.exports.config = {
	name: "Bangladesh",
 version: "1.0.1",
	hasPermssion: 0,
	credits: "VanHung - Fixed by SUJON", 
	description: "hihihihi",
	commandCategory: "no prefix",
	usages: "Juwel ke ",
 cooldowns: 5, 
};

module.exports.handleEvent = function({ api, event, client, __GLOBAL }) {
	var { threadID, messageID } = event;
	if (event.body.indexOf("Admin ke")==0 || event.body.indexOf("Admin")==0 || event.body.indexOf("Boos")==0 || event.body.indexOf("জুয়েল কে")==0) {
		var msg = {
				body: "╭──────•◈•───────╮\n  \n\n
┃ 𝐀𝐌𝐀𝐑..𝐁𝐎𝐎𝐒...𝐉𝐔𝐖𝐄𝐋..
┃  .... 𝐄𝐑𝐀...𝐏𝐀𝐑𝐈𝐂𝐎𝐘𝐀....
┣━━━━━━━━━━━━━━━┫
┃  🔰 👑𝗔𝗗𝗠𝗜𝗡👑🔰      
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
┗━━━━━━━━━━━━━━━┛ \n𝐌𝐑 𝐉𝐔𝐖𝐄𝐋 𝐂𝐡𝐚𝐭 𝐁𝐨𝐭\n\n╰──────•◈•───────╯",
			}
			api.sendMessage( msg, threadID, messageID);
 api.setMessageReaction("🔰", event.messageID, (err) => {}, true)
		ts.run = function({ api, event, client, __GLOBAL }) {

 }
