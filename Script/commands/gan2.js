const fs = require("fs");
const request = require("request");

let lastPlayed = -1;

module.exports.config = {
 name: "gan2",
 version: "1.0.0",
 hasPermission: 0,
 credits: "Shahadat Islam",
 description: "Play random song with prefix command",
 commandCategory: "music",
 usages: "[prefix]gan",
 cooldowns: 5
};

const songLinks = [
 "https://drive.google.com/uc?export=download&id=1AdS9mgxU3UlrcP8TZ2WxbQJ8UEM3PR6G",
 "https://drive.google.com/uc?export=download&id=1g0n3RaDF-mfmOyjJId2dbXR56xj7TzCc",
 "https://drive.google.com/uc?export=download&id=18nuRhfP1Qp7LHN0uKD46dlcFG-UcARis",
 "https://drive.google.com/uc?export=download&id=13lbdPCmG60gvJIVCYzJCn1jjTCpbo9lf",
 "https://drive.google.com/uc?export=download&id=1HMPraoBKyYVeDuAcFgfKLe6__z2ZCi2q",
 "https://drive.google.com/uc?export=download&id=14ja43_6uLg6S0jLe4-C4ajOX16h__5hj",
 "https://drive.google.com/uc?export=download&id=1lEcZwhdGdL9gc9qrft3dTNy1lLflIzr1",
 "https://drive.google.com/uc?export=download&id=1OCawcG2JSmArhyEc-6BoqGdSI2HiLaTP",
 "https://drive.google.com/uc?export=download&id=1IIsWxoUNXvLs3KXLs_cnkg723vLgGx8i",
 "https://drive.google.com/uc?export=download&id=1TYs_B5eC2732RDV8Hdcv9xLCrVFeUMYb",
 "https://drive.google.com/uc?export=download&id=1A9HE9dMZo_d6cI27dMGbWfQZBvDVSoWq",
 "https://drive.google.com/uc?export=download&id=1W1e31YtsrSmMgEBydzPXHiyVdKFgH1sj",
 "https://drive.google.com/uc?export=download&id=1gpo-vaHpI0LNxgYmezUXBCscokuNpOAb",
 "https://drive.google.com/uc?export=download&id=198sw0YhA1gY2DhFmyxnccVEr1v8hT8za",
 "https://drive.google.com/uc?export=download&id=1BXeeOqZSOjOuJO4GXYbGh5V_PJVMknuw",
];

module.exports.run = async function ({ api, event, args }) {
 const { threadID, messageID } = event;

 if (songLinks.length === 0) {
 return api.sendMessage("❌ No songs available in the list!", threadID, messageID);
 }

 // Set reaction to indicate processing
 api.setMessageReaction("⌛", messageID, () => {}, true);

 // Select a random song (different from last played)
 let index;
 do {
 index = Math.floor(Math.random() * songLinks.length);
 } while (index === lastPlayed && songLinks.length > 1);

 lastPlayed = index;
 const url = songLinks[index];
 const filePath = `${__dirname}/cache/mysong_${index}.mp3`;

 // Download and send the song
 request(encodeURI(url))
 .pipe(fs.createWriteStream(filePath))
 .on("close", () => {
 api.sendMessage({
 body: "🎶 Here's your requested song:",
 attachment: fs.createReadStream(filePath)
 }, threadID, () => {
 // Delete the file after sending
 try {
 fs.unlinkSync(filePath);
 } catch (err) {
 console.error("Error deleting file:", err);
 }
 }, messageID);
 })
 .on("error", (err) => {
 console.error("Download error:", err);
 api.sendMessage("❌ Failed to download the song. Please try again later.", threadID, messageID);
 });
};
