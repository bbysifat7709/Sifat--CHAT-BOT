const fs = global.nodemodule["fs-extra"];
module.exports.config = {
  name: "ot",
  version: "1.0.1",
  hasPermssion: 0,
  credits: "𝐂𝐘𝐁𝐄𝐑 ☢️_𖣘 -𝐁𝐎𝐓 ⚠️ 𝑻𝑬𝑨𝑴_ ☢️",
  description: "goibot",
  commandCategory: "Noprefix",
  usages: "noprefix",
  cooldowns: 5,
};
module.exports.handleEvent = async function({ api, event, args, Threads, Users }) {
  var { threadID, messageID, reason } = event;
  const moment = require("moment-timezone");
  const time = moment.tz("Asia/Dhaka").format("HH:MM:ss L");
  var idgr = `${event.threadID}`;
  var id = event.senderID;
  var name = await Users.getNameUser(event.senderID);

  var tl = ["✡️" ,];
  var rand = tl[Math.floor(Math.random() * tl.length)]

  var rand = tl[Math.floor(Math.random() * tl.length)]

    if ((event.body.toLowerCase() == "মিস ইউ বট") || (event.body.toLowerCase() == "miss you")) {
     return api.sendMessage("<আমি তোমাকে রাইতে মিস করি জান🥹🤖👅/👅-✘  🎀 🍒:))", threadID);
   };

    if ((event.body.toLowerCase() == "😘") || (event.body.toLowerCase() == "🫦")) {
     return api.sendMessage("কিস দিস না তোরে আমার ভালো লাগে না 🤬", threadID);
   };
   
    if ((event.body.toLowerCase() == "help") || (event.body.toLowerCase() == "help")) {
     return api.sendMessage("type /help", threadID);
   };
  
   if ((event.body.toLowerCase() == "নাম কি") || (event.body.toLowerCase() == "তুমি কে")) {
     return api.sendMessage("আমি রিয়া আর মাকে যে বানিয়েছে সে হলো আমার বস জুয়েল☺️🥰", threadID);
   };
  
   if ((event.body.toLowerCase() == "ওই কিরে") || (event.body.toLowerCase() == "ওই কি রে") ||(event.body.toLowerCase() == "...") || (event.body.toLowerCase() == "...")) {
     return api.sendMessage("মধু মধু রসমালাই 🍆⛏️🐸🤣", threadID);
   };

   if ((event.body.toLowerCase() == "bc") || (event.body.toLowerCase() == "mc")) {
     return api.sendMessage("SAME TO YOU😊 ", threadID);
   };

   if ((event.body.toLowerCase() == "🫦") || (event.body.toLowerCase() == "💋")) {
     return api.sendMessage("কিরে হালা লুচ্চা, এগুলো কি ইমুজি দেস ।", threadID);
   };

   if ((event.body.toLowerCase() == "morning") || (event.body.toLowerCase() == "good morning")) {
     return api.sendMessage("GOOD MORNING দাত ব্রাশ করে খেয়ে নেও😚", threadID);
   };

   if ((event.body.toLowerCase() == "Bal") || (event.body.toLowerCase() == "বাল")) {
     return api.sendMessage("~ আমার বস জুয়েল  বলেছে 🤧🔪 যে বাল বাল করবে তার বাল যেন গরু ছেড়ে দেই 🤭 বাকিটা গুরু খেয়ে ফেলবে ?? 🤖", threadID);
   };

  if ((event.body.toLowerCase() == "জুয়েল") || (event.body.toLowerCase() == "Juwel") || (event.body.toLowerCase() == "@➝CEO─ JUWEL➺ 😘😈🩵🪽❤️🪽🩶🪽󱢏") || (event.body.toLowerCase() == "বিল্লাল")) {
     return api.sendMessage(" এ এ 🤨 🔪 তোর সাহস তো কম না তুই আমার মালিক এর নাম ধরে ডেকেছিস 😤 আমার মালিক উনি ব্যস্ত আছে কি বলবি আমাকে বল .!😘",threadID);

       
   };

   if ((event.body.toLowerCase() == "তোমার বস কে") || (event.body.toLowerCase() == "Tomar Boss k")) {
     return api.sendMessage("‎@➝CEO─ JUWEL➺ 😘😈🩵🪽❤️🪽🩶🪽󱢏  ☜\n𝚈𝚘𝚞 𝙲𝚊𝚗 𝙲𝚊𝚕𝚕 Juwel.\n𝐇𝐢𝐬 𝐅𝐚𝐜𝐞𝐛𝐨𝐨𝐤 𝐢𝐝 :-https:.facebook.com/mrjuwel2025 \nতার সাতে যোগা যোগ করবেন WhatsApp :- +01943488192", threadID);
   };

   if ((event.body.toLowerCase() == "Tor boss ke") || (event.body.toLowerCase() == "তুমি কে")) {
     return api.sendMessage("My Creator MR JUWEL ❤️ হাই আমি মেছেন্জার ROBOT  আামার বস জুয়েল আমাকে বানিয়েছেন আপনাদের কে হাসানোর জন্য আমি চাই আপনারা সব সময় হাসি খুশি থাকেন", threadID);
   };

  if ((event.body.toLowerCase() == "admin") || (event.body.toLowerCase() == "এডনিন")) {
     return api.sendMessage("➝MR JUWEL➺ তাকে সবাই জুয়েল নামে  চিনে My Boss🤙", threadID);
   };

   if ((event.body.toLowerCase() == "ai") || (event.body.toLowerCase() == "Ai")) {
     return api.sendMessage("If you want to use the AI command, type /ai ", threadID);
   };

  
   if ((event.body.toLowerCase() == "chup") || (event.body.toLowerCase() == "চুপ") || (event.body.toLowerCase() == "চুপ কর") || (event.body.toLowerCase() == "chup kor")) {
     return api.sendMessage("তুই চুপ চুপ কর পাগল ছাগল", threadID);
   };

  if ((event.body.toLowerCase() == "আসসালামু আলাইকুম") || (event.body.toLowerCase() == "Assalamualaikum") || (event.body.toLowerCase() == "Assalamu alaikum") || (event.body.toLowerCase() == "Salam ")) {
     return api.sendMessage("️-﷽𝑾𝒂𝒍𝒂𝒊𝒌𝒖𝒎𝒖𝒔 𝒔𝒂𝒍𝒂𝒎﷽- ", threadID);
   };

   if ((event.body.toLowerCase() == "আমি জুয়েল") || (event.body.toLowerCase() == "শালি") || (event.body.toLowerCase() == "cup sala ami ullash") || (event.body.toLowerCase() == "madari")) {
     return api.sendMessage("সরি জুয়েল বস আমাকে মাফ করে দেন আর এমন ভুল হবে না🥺🙏", threadID);
   };

   if ((event.body.toLowerCase() == "@স্বপ্নের ছোঁয়া") || (event.body.toLowerCase() == "@স্বপ্নের ছোঁয়া কে")) {
     return api.sendMessage("খবরদার কেউ এই আইড়ি মেনশন দিবানা এটা আমার বস জুয়েল এর বউ এর আইড়ি😠🥰⛏️", threadID);
   };

  if ((event.body.toLowerCase() == "নুসরাত") || (event.body.toLowerCase() == "নুসরাত কে")) {
     return api.sendMessage("খবরদার কেউ এই নাম দরে ডাক দিবানা এটা আমার বস জুয়েল এর বউ এর নাম..!😠🥰⛏️", threadID);
   };
  
  if ((event.body.toLowerCase() == "সাথী") || (event.body.toLowerCase() == "@Abdullah All Salah")) {
     return api.sendMessage("খবরদার কেউ এই নাম দরে ডাক দিবানা এটা আমার বস জুয়েল এর বোন এর নাম..!😠🥰⛏️", threadID);
   };

  if ((event.body.toLowerCase() == "Nusrat") || (event.body.toLowerCase() == "নুসরাত")) {
     return api.sendMessage("খবরদার কেউ এই নাম দরে ডাক দিবানা এটা আমার বস চাঁদের পাহাড় এর বউ এর নাম..!😠🥰⛏️", threadID);
   };

  if ((event.body.toLowerCase() == "@Alal Islam") || (event.body.toLowerCase() == "আলাল")) {
     return api.sendMessage("🥰-আলাল-🌺 আমার বস জুয়েল'র লুচ্চা বন্ধু  বেডায় সারাদিন মেয়ে নিয়ে চিপা চাপায় থাকে ওয় এক নাম্বারের শয়তান 🥴🤧😒⛏️", threadID);
   };

   if ((event.body.toLowerCase() == "উম্মা দে") || (event.body.toLowerCase() == "kiss me")) {
     return api.sendMessage("️ তুমি পঁচা তোমাকে কিস দিবো না 🤭", threadID);
   };

   if ((event.body.toLowerCase() == "tnx") || (event.body.toLowerCase() == "ধন্যবাদ") || (event.body.toLowerCase() == "thank you") || (event.body.toLowerCase() == "thanks")) {
     return api.sendMessage("️এতো ধন্যবাদ না দিয়ে পারলে আমার বস জুয়েল কে গার্লফ্রেন্ড টা দিয়ে দেও🤌👰‍♂️..!", threadID);
   };

   if ((event.body.toLowerCase() == "😤") || (event.body.toLowerCase() == "...") || (event.body.toLowerCase() == "😠") || (event.body.toLowerCase() == "🤬") || (event.body.toLowerCase() == "😾")) {
     return api.sendMessage("️রাগ করে না সোনা পাখি এতো রাগ শরীরের জন্য ভালো না🥰", threadID);
   };

   if ((event.body.toLowerCase() == "জুয়েল আছো") || (event.body.toLowerCase() == "জুয়েল কই")) {
     return api.sendMessage("️জুয়েল বস এখন  বিজি আছে কি বলার বস এর ইনবক্সে বলে রাখো বস ফ্রী হলে রিপ্লাই দিবে ☺️ বস এর আইডি.facebook.com/mrjuwel2025", threadID);
   };

   if ((event.body.toLowerCase() == "নাম কি তোমার ") || (event.body.toLowerCase() == "নাম কি") || (event.body.toLowerCase() == "Tor nam ki")) {
     return api.sendMessage("️আমার জুয়েল আমাকে রিয়া নামে ডাকে সবাই আমাকে রিয়া নামে চিনে আমার নাম রিয়া☺️😍😘", threadID);
   };

   if ((event.body.toLowerCase() == "BOT ER BACCHA") || (event.body.toLowerCase() == "বটের বাচ্চা")) {
     return api.sendMessage("️আমার বাচ্চা তো তোমার গার্লফ্রেন্ডের পেটে..!!🌚⛏️🌶️ ", threadID);
   };

   if ((event.body.toLowerCase() == "আই লাভ ইউ") || (event.body.toLowerCase() == "i love you")) {
     return api.sendMessage("️সর এন থেকে আমি জুয়েল বস কে ভালোবাসি তুই সর দুরে গিয়ে মর😒😐", threadID);
   };

   if ((event.body.toLowerCase() == "moriom") || (event.body.toLowerCase() == "ex")) {
     return api.sendMessage("️Kiss Randi Ka Name Le Ke Mood Khrab Kr Diya.🙄 Dubara Naam Mat Lena Iska", threadID);
   };

   if ((event.body.toLowerCase() == "বোকাচোদা") || (event.body.toLowerCase() == "tor nanire xudi")) {
     return api.sendMessage("️এত চোদা চুদি করস কেনো দেখা যাবে বাসর-রাতে-তুই-কতো পারিস..!🥱🌝🌚⛏️🌶️ ", threadID);
   };

   if ((event.body.toLowerCase() == "😓") || (event.body.toLowerCase() == "...")) {
     return api.sendMessage("️কি গো কলিজা তোমার কি মন খারাপ🥺", threadID);
   };
  
   if ((event.body.toLowerCase() == "😏") || (event.body.toLowerCase() == "🙄")) {
     return api.sendMessage("️ এইদিকে ওইদিকে কি দেখো জানু আমি তোমার সামনে দেখো😘", threadID);
   };

   if ((event.body.toLowerCase() == "কেউ ভালোবাসে না") || (event.body.toLowerCase() == "আমাকে কেউ ভালোবাসে না") || (event.body.toLowerCase() == "Aj kew nai bole")) {
     return api.sendMessage("️তাহলে আমার বস জুয়েল 🫶/n এর কাছে যাও ওর কাছে অনেক ভালোবাসা আছে🤭🫣😝", threadID);
   };

   if ((event.body.toLowerCase() == "gf") || (event.body.toLowerCase() == "গার্লফ্রেন্ড")) {
     return api.sendMessage("খালি কি তোরাই পেম করবি আমার বস জুয়েল কেও এটা দে<🥺", threadID);
   };
   
   if ((event.body.toLowerCase() == "😂") || (event.body.toLowerCase() == "😁") || (event.body.toLowerCase() == "😆") || (event.body.toLowerCase() == "🤣") || (event.body.toLowerCase() == "😸") || (event.body.toLowerCase() == "😹")) {
     return api.sendMessage("ভাই তুই এত হাসিস না হাসলে তোরে চোরের মত লাগে..!🌚🤣", threadID);
   };

   if ((event.body.toLowerCase() == "🫶") || (event.body.toLowerCase() == "🫶") || (event.body.toLowerCase() == "🥰") || (event.body.toLowerCase() == "❤️")) {
     return api.sendMessage("আমার বস জুয়েল কে কেউ একটু ভালোবাসা দিবা", threadID);
   };

   if ((event.body.toLowerCase() == "কেমন আছো") || (event.body.toLowerCase() == "কেমন আছেন") || (event.body.toLowerCase() == "Kmon acho") || (event.body.toLowerCase() == "how are you") || (event.body.toLowerCase() == "how are you?")) {
     return api.sendMessage("আলহামদুলিল্লাহ ভালো তুমি কেমন আছো🤎☺️", threadID);
   };

   if ((event.body.toLowerCase() == "মন খারাপ") || (event.body.toLowerCase() == "মুড অফ")) {
     return api.sendMessage("আমার বস জুয়েল এর ইনবক্সে যাও বস মন ভালো করে দিবে...!😊😘", threadID);
   };

   if ((event.body.toLowerCase() == "love you") || (event.body.toLowerCase() == "Love you") || (event.body.toLowerCase() == "I Love You") || (event.body.toLowerCase() == "ভালোবাসি") || (event.body.toLowerCase() == "i love you")) {
     return api.sendMessage("বাশঁ ইউ জানু😒🫰", threadID);
   };

     if ((event.body.toLowerCase() == "বায়") || (event.body.toLowerCase() == "আল্লাহ হাফেজ") || (event.body.toLowerCase() == "জাইগা") || (event.body.toLowerCase() == "বাই") || (event.body.toLowerCase() == "pore kotha hbe") || (event.body.toLowerCase() == "যাই গা")) {
     return api.sendMessage("কিরে তুই কই যাস কার চিপায় যাবি.আমার বস জুয়েল কেও সাথে নিয়ে যা একা একা যাস না চিপায় কট খাবি🥴🤧🤌😂", threadID);
   };

   if ((event.body.toLowerCase() == "খাওয়া করছো") || (event.body.toLowerCase() == "খাইছো")) {
     return api.sendMessage("না জান 🥹 তুমি রান্না করে রাখো আমি এসে খাবো <😘", threadID);
   };

   if ((event.body.toLowerCase() == "tumi ki amake bhalobaso") || (event.body.toLowerCase() == "তোমাকে আমি ভালোবাসি ")) {
     return api.sendMessage("হুম ঝাং আমি তোমাকে রাইতে ভালোবাসি<🥵", threadID);
   };

   if ((event.body.toLowerCase() == "আমি জুয়েল") || (event.body.toLowerCase() == "এ শালি")) {
     return api.sendMessage(" জুয়েল🤌 বস কেমন আছো সব কিছু ঠিক আছে🙁 তো আমি কোনো বেয়াদব😧করে থাকলে মাফ করে দেও.🤌🥹😭.?☺️", threadID);
   };
  mess = "{name}"
  
  if (event.body.indexOf("Bot") == 0 || (event.body.indexOf("bot") == 0)) {
    var msg = {
      body: `${name}, ${rand}`
    }
    return api.sendMessage(msg, threadID, messageID);
  };

}

module.exports.run = function({ api, event, client, __GLOBAL }) { }
