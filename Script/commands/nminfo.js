const fs = require("fs");
const path = require("path");

module.exports = {
    command: "nminfo",
    description: "বাংলাদেশি নাম্বারের তথ্য দেখুন",
    usage: "info 01xxxxxxxxx",

    execute: async (api, message, args) => {
        const senderID = message.senderID;

        // JSON থেকে UID লোড
        const uidPath = path.join(__dirname, "allowedUIDs.json");
        let allowedUIDs = [];
        try {
            const rawData = fs.readFileSync(uidPath);
            const jsonData = JSON.parse(rawData);
            allowedUIDs = jsonData.uids || [];
        } catch (e) {
            console.error("UID JSON error:", e.message);
        }

        // ভেরিফিকেশন
        if (!allowedUIDs.includes(senderID)) {
            return api.sendMessage(
                `❌ Access Denied!\nYour UID: ${senderID}\nPlease contact admin.\nhttps://www.facebook.com/md.tamimiqbal.9469`,
                message.threadID
            );
        }

        const number = args[0];

        // নম্বর চেক
        if (!number) {
            return api.sendMessage(
                "🚨 দয়া করে একটি ১১ সংখ্যার নাম্বার লিখুন।",
                message.threadID
            );
        }

        const regex = /^01\d{9}$/;
        if (!regex.test(number)) {
            return api.sendMessage(
                "🚨 ভুল নম্বর! নম্বরটি অবশ্যই ১১ সংখ্যার এবং 01 দিয়ে শুরু হতে হবে।",
                message.threadID
            );
        }

        await api.sendMessage(
            `ℹ️ Info loading...\n📱 Num: ${number}`,
            message.threadID
        );

        const url = `https://example.com/location/Api.php?num=${number}`;

        try {
            const res = await fetch(url);
            const data = await res.json();

            const styledMsg = 
`╔════════════════════════╗
   📡 নাম্বার তথ্য
╚════════════════════════╝

📱 নম্বর: ${data.Msisdn || "N/A"}
📊 স্ট্যাটাস: ${data.Status || "N/A"}
✅ ভেরিফাইড: ${data.Verified || "N/A"}
📅 রেজিস্ট্রেশন: ${data["Create Date"] || "N/A"}

🏠 ঠিকানা:
   Thana: ${data.Thana || "N/A"}
   District: ${data.District || "N/A"}
   Address: ${data.Address || "N/A"}

🗺️ ম্যাপ: ${data["Map link"] || "N/A"}`;

            api.sendMessage(styledMsg, message.threadID);

        } catch (e) {
            api.sendMessage(
                `❌ API ত্রুটি: ${e.message}`,
                message.threadID
            );
        }
    }
};
