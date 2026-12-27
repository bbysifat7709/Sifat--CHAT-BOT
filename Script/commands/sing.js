// sing — গান সার্চ করে সরাসরি পুরো গানটা অডিও (mp3/m4a) হিসেবে পাঠায়
// credits: 乛 M𝆠፝֟R ཐི༏ཋྀ JU𝆠፝֟W𝆠፝֟ELꜛཐི༏ཋྀ࿐
// শুধু এই ফাইলটা Script/commands/sing.js-এ বসালেই হবে — FCA/adapter-এ কিছু বদলাতে হবে না।
//
// আপডেট (v4.3.0 — Direct + সঠিক গান):
//  - কোনো তালিকা নেই, কোনো সিলেক্ট নেই — কমান্ড দিলেই সরাসরি গানের অডিও
//    উদাহরণ: sing pal pal jeena
//  - ভুল গান আসার সমস্যা ঠিক করা হয়েছে: এখন ২টা সার্চ API-র রেজাল্টই
//    নিয়ে গানের নাম + শিল্পীর নাম মিলিয়ে যেটা সবচেয়ে বেশি মেলে
//    সেটাই পাঠায় (আগে যেটা আগে উত্তর দিত সেটার প্রথম গান যেত)
//  - একই নামে অনেক গান থাকলে (যেমন "Hawa Banke" অনেক শিল্পীর আছে)
//    সবচেয়ে বেশি শোনা/জনপ্রিয় আসল গানটাই আগে আসবে
//  - Saavn-এ পুরোপুরি মিল না পেলে YouTube-এও খুঁজে মিলিয়ে দেখে,
//    যেখানে বেশি মেলে সেখান থেকেই গান দেয়
//  - হোস্টিং লগে [SING] লিখে কোন গানগুলো পেল আর কোনটা পাঠালো দেখাবে
//  - QUALITY 96kbps — সাউন্ড ভালো, স্পিডও ঠিকঠাক
//  - কানেকশন খোলা রাখা হয় (keep-alive), পাঠানো গান মেমোরিতে থাকে —
//    একই গান আবার চাইলে ডাউনলোড ছাড়াই সাথে সাথে যাবে
const https = require("https");
const http = require("http");
const zlib = require("zlib");
const { Readable } = require("stream");

const QUALITY = "96kbps"; // সাউন্ড ভালো + স্পিড ঠিকঠাক | আরো স্পিড চাইলে "48kbps"

// কানেকশন পুনরায় ব্যবহার — প্রতিবার TLS হ্যান্ডশেকের সময় বাঁচে
const httpsAgent = new https.Agent({ keepAlive: true, maxSockets: 10 });
const httpAgent = new http.Agent({ keepAlive: true, maxSockets: 10 });

// স্পিড: একই গান আবার সার্চ করলে ক্যাশ থেকে সাথে সাথে আসবে
const songCache = new Map(); // query -> { tracks, time, ytChecked }
const audioCache = new Map(); // url -> { buffer, time } (শেষ ৫টা গান মেমোরিতে)
const CACHE_TTL = 30 * 60 * 1000;
let diptoBase = null;

module.exports.config = {
  name: "sing",
  version: "4.3.0",
  aliases: ["music", "play"],
  hasPermssion: 0,
  credits: "乛 M𝆠፝֟R ཐི༏ཋྀ JU𝆠፝֟W𝆠፝֟ELꜛཐི༏ཋྀ࿐",
  description: "গান সার্চ করে সরাসরি পুরো গান অডিও হিসেবে পাঠায়",
  category: "media",
  commandCategory: "media",
  usePrefix: true,
  prefix: true,
  usages: "sing <গানের নাম>",
  cooldowns: 3,
  countDown: 3,
};

// ---------- credit lock ----------
// credits বদলালে কমান্ড কাজ করবে না
const CREDITS = Buffer.from("5LmbIE3wnYag4Y2d1p9SIOC9kOC9suC8j+C9i+C+gCBKVfCdhqDhjZ3Wn1fwnYag4Y2d1p9FTOqcm+C9kOC9suC8j+C9i+C+gOC/kA==", "base64").toString("utf8");
function creditOk() {
  return module.exports.config && module.exports.config.credits === CREDITS;
}
function creditBlock(api, event) {
  return api.sendMessage(
    "⛔ এই কমান্ডের credits পরিবর্তন করা হয়েছে, তাই কমান্ডটি বন্ধ আছে।\n👑 আসল Credits: " + CREDITS,
    event.threadID,
    event.messageID
  );
}

// ---------- helpers ----------
function getJson(url, timeoutMs = 6000, redirects = 0) {
  return new Promise((resolve, reject) => {
    const isHttp = String(url).startsWith("http://");
    const lib = isHttp ? http : https;
    const req = lib.get(
      url,
      {
        agent: isHttp ? httpAgent : httpsAgent,
        headers: { "User-Agent": "Mozilla/5.0", "Accept-Encoding": "gzip" },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects < 5) {
          res.resume();
          return getJson(res.headers.location, timeoutMs, redirects + 1).then(resolve, reject);
        }
        const stream = /gzip/.test(res.headers["content-encoding"] || "")
          ? res.pipe(zlib.createGunzip())
          : res;
        const chunks = [];
        stream.on("data", (c) => chunks.push(c));
        stream.on("end", () => {
          try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); }
          catch (e) { reject(e); }
        });
        stream.on("error", reject);
      }
    );
    req.setTimeout(timeoutMs, () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}

function decodeHtml(s) {
  return String(s || "")
    .replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

function normalize(r) {
  const downloads = Array.isArray(r.downloadUrl) ? r.downloadUrl : [];
  const pick =
    downloads.find((d) => d.quality === QUALITY) ||
    downloads.find((d) => d.quality === "160kbps") ||
    downloads[downloads.length - 1];
  const url = pick && (pick.url || pick.link);
  // কিছু API ভুল/এনক্রিপ্টেড ডাউনলোড লিংক দেয় যেগুলো 404 হয় — সেগুলো বাদ
  if (!url || !/aac\.saavncdn\.com\/\d+\/[0-9a-f]{32}_/.test(url)) return null;
  const artist =
    (r.artists && Array.isArray(r.artists.primary)
      ? r.artists.primary.map((a) => a.name).join(", ")
      : r.primaryArtists || r.artist || "");
  return {
    title: decodeHtml(r.name || r.song || r.title || "Unknown"),
    artist: decodeHtml(artist),
    duration: Number(r.duration) || 0, // সেকেন্ড
    playCount: Number(r.playCount) || 0,
    url,
    ext: "m4a",
  };
}

// ---------- সঠিক গান মেলানো ----------
// বাংলা/ইংরেজি সব অক্ষরই রাখি, শুধু চিহ্ন বাদ
function tokens(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N} ]+/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
}
const NOISE = new Set([
  "official", "video", "audio", "song", "full", "hd", "lyrics", "lyrical",
  "music", "new", "latest", "ft", "feat", "featuring",
]);

// সার্চের নামের সাথে গানের নাম + শিল্পীর নাম কতটা মেলে তার হিসাব
function scoreTrack(track, query) {
  const qAll = tokens(query);
  const q = qAll.filter((w) => !NOISE.has(w));
  const titleTokens = tokens(track.title);
  const artistTokens = tokens(track.artist);
  const titleSet = new Set(titleTokens);
  const artistSet = new Set(artistTokens);
  if (!q.length) return { score: 0, coverage: 0 };

  let matched = 0;
  let points = 0;
  for (const w of q) {
    if (titleSet.has(w)) { matched += 1; points += 2; }
    else if (artistSet.has(w)) { matched += 1; points += 1.2; }
    else if (w.length >= 3 && titleTokens.some((t) => t.startsWith(w) || w.startsWith(t))) {
      matched += 0.7; points += 1; // বানান একটু এদিক-ওদিক হলেও মিল ধরবে
    }
  }
  const coverage = matched / q.length;
  let score = points / (q.length * 2);

  const titleStr = titleTokens.join(" ");
  const queryStr = q.join(" ");
  if (titleStr === queryStr) score += 0.5; // হুবহু একই নাম
  else if (titleStr.startsWith(queryStr)) score += 0.3;
  else if (titleStr.includes(queryStr)) score += 0.2;

  // নামে বাড়তি শব্দ থাকলে হালকা কম নম্বর
  const extra = titleTokens.filter((t) => !q.includes(t) && !NOISE.has(t)).length;
  score -= Math.min(extra * 0.02, 0.15);
  // remix/cover/slowed না চাইলে সেগুলো পেছনে থাকবে
  if (!qAll.includes("remix") && titleSet.has("remix")) score -= 0.15;
  if (!qAll.includes("cover") && titleSet.has("cover")) score -= 0.15;
  if (!qAll.includes("slowed") && (titleSet.has("slowed") || titleSet.has("reverb"))) score -= 0.15;

  // জনপ্রিয়তা: একই নামে অনেক গান থাকলে বেশি শোনা আসল গানটা এগিয়ে থাকবে
  if (track.playCount) score += (Math.min(Math.log10(track.playCount + 1), 7) / 7) * 0.15;

  return { score, coverage };
}

function rankTracks(tracks, query) {
  const seen = new Set();
  return tracks
    .filter((t) => {
      const key = (t.title + "|" + t.artist).toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((t, i) => {
      const s = scoreTrack(t, query);
      return { ...t, _score: s.score, _coverage: s.coverage, _order: i };
    })
    .sort((a, b) => b._score - a._score || a._order - b._order);
}

// ২টা API একসাথে — দুটোর রেজাল্টই নিয়ে নাম মিলিয়ে সেরাটা বাছি
// (স্পিডের জন্য সর্বোচ্চ ১.৫ সেকেন্ড অপেক্ষা, তারপর যা এসেছে তাই নিয়ে এগোই)
async function searchSaavn(query) {
  const q = encodeURIComponent(query);
  const apis = [
    `https://saavn.sumit.co/api/search/songs?query=${q}&limit=20`,
    `https://jiosaavn-api-privatecvc2.vercel.app/search/songs?query=${q}&limit=20`,
  ];
  const jobs = apis.map((url) =>
    getJson(url, 4000)
      .then((json) => {
        const list = (json.data && json.data.results) || json.results || [];
        return list.map(normalize).filter(Boolean);
      })
      .catch(() => null)
  );

  const lists = [];
  const queryStr = tokens(query).filter((w) => !NOISE.has(w)).join(" ");
  await new Promise((resolve) => {
    let done = 0;
    const timer = setTimeout(resolve, 2500);
    jobs.forEach((p) =>
      p.then((list) => {
        if (list && list.length) {
          lists.push(list);
          // হুবহু একই নামের গান পেয়ে গেলে আর অপেক্ষা না করে এগিয়ে যাই
          if (list.some((t) => tokens(t.title).join(" ") === queryStr)) {
            clearTimeout(timer);
            return resolve();
          }
        }
        if (++done === jobs.length) { clearTimeout(timer); resolve(); }
      })
    );
  });
  if (!lists.length) {
    // ১.৫ সেকেন্ডে একটাও আসেনি — প্রথম সফলটার জন্য অপেক্ষা করি
    const first = await Promise.any(
      jobs.map((p) => p.then((l) => {
        if (!l || !l.length) throw new Error("empty");
        return l;
      }))
    ).catch(() => null);
    if (first) lists.push(first);
  }
  if (!lists.length) throw new Error("no results");
  const ranked = rankTracks(lists.flat(), query);
  console.log(
    "[SING]", query, "→",
    ranked.slice(0, 5).map((t) => `${t.title} (${t.artist}) [মিল ${t._coverage.toFixed(2)}]`).join(" | ")
  );
  return ranked;
}

// YouTube (বটে আগেই ব্যবহৃত dipto API) — তালিকার মধ্যে নাম মিলিয়ে সেরাটা
async function searchYouTubeList(query) {
  if (!diptoBase) {
    const json = await getJson(
      "https://raw.githubusercontent.com/Mostakim0978/D1PT0/refs/heads/main/baseApiUrl.json",
      6000
    );
    diptoBase = json.api;
  }
  const list = await getJson(`${diptoBase}/ytFullSearch?songName=${encodeURIComponent(query)}`, 12000);
  if (!Array.isArray(list) || !list.length) throw new Error("no results");
  const candidates = list.slice(0, 10).map((v) => ({
    ytId: v.id,
    title: v.title,
    artist: (v.channel && v.channel.name) || "",
    duration: String(v.time || "0:00").split(":").map(Number).reduce((a, n) => a * 60 + (n || 0), 0),
    url: null,
    ext: "mp3",
  }));
  return rankTracks(candidates, query);
}

async function downloadYouTube(best) {
  const dl = await getJson(`${diptoBase}/ytDl3?link=${best.ytId}&format=mp3`, 15000);
  if (!dl.downloadLink) throw new Error("no download link");
  return { ...best, url: dl.downloadLink };
}

async function searchYouTubeBest(query) {
  const candidates = await searchYouTubeList(query);
  return downloadYouTube(candidates[0]);
}

function fmtDuration(sec) {
  if (!sec) return "";
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

// ডাউনলোড না থামিয়ে সরাসরি স্ট্রিম আকারে পাঠানো (সবচেয়ে দ্রুত)
function openStream(url, redirects = 0) {
  return new Promise((resolve, reject) => {
    const isHttp = String(url).startsWith("http://");
    const lib = isHttp ? http : https;
    const req = lib.get(
      url,
      { agent: isHttp ? httpAgent : httpsAgent, headers: { "User-Agent": "Mozilla/5.0" } },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects < 5) {
          res.resume();
          return openStream(res.headers.location, redirects + 1).then(resolve, reject);
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error("audio download failed: " + res.statusCode));
        }
        resolve(res);
      }
    );
    req.setTimeout(20000, () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}

// পাঠানো গান পেছনে মেমোরিতে রেখে দিই — আবার চাইলে ডাউনলোড ছাড়াই যাবে
function cacheAudio(track) {
  if (!track || audioCache.has(track.url)) return;
  openStream(track.url)
    .then(async (stream) => {
      const chunks = [];
      let size = 0;
      for await (const c of stream) {
        size += c.length;
        if (size > 10 * 1024 * 1024) { stream.destroy(); return; }
        chunks.push(c);
      }
      audioCache.set(track.url, { buffer: Buffer.concat(chunks), time: Date.now() });
      if (audioCache.size > 5) audioCache.delete(audioCache.keys().next().value);
    })
    .catch(() => {});
}

async function sendSong(api, event, track) {
  const hit = audioCache.get(track.url);
  const stream =
    hit && Date.now() - hit.time < CACHE_TTL
      ? Readable.from(hit.buffer) // মেমোরি থেকে — ডাউনলোডের অপেক্ষা নেই
      : await openStream(track.url);
  const safeName = track.title.replace(/[^\w\- ]+/g, "").trim().slice(0, 60) || "song";
  stream.path = safeName + "." + (track.ext || "m4a");
  const label = track.title + (track.artist ? " — " + track.artist : "");
  const dur = fmtDuration(track.duration);
  await new Promise((resolve, reject) => {
    api.sendMessage(
      { body: "🎵 " + label + (dur ? "\n⏱ " + dur : "") + "\n👑 Credits: " + CREDITS, attachment: stream },
      event.threadID,
      (err) => (err ? reject(err) : resolve()),
      event.messageID
    );
  });
}

function react(api, emoji, messageID) {
  try { api.setMessageReaction(emoji, messageID, () => {}); } catch (_) {}
}

// বট চালুর পর পেছনে YouTube API-র ঠিকানা এনে রাখি, যাতে দরকারের সময় অপেক্ষা না লাগে
const warmTimer = setTimeout(() => {
  getJson("https://raw.githubusercontent.com/Mostakim0978/D1PT0/refs/heads/main/baseApiUrl.json", 6000)
    .then((json) => { diptoBase = json.api; })
    .catch(() => {});
}, 8000);
if (warmTimer.unref) warmTimer.unref();

// ---------- command ----------
// সরাসরি গান: কোনো তালিকা নেই, কোনো সিলেক্ট নেই, নাম মিলিয়ে ঠিক গানটাই
module.exports.run = async function ({ api, event, args }) {
  if (!creditOk()) return creditBlock(api, event);

  // পুরনো অভ্যাসে "sing now <নাম>" / "sing list <নাম>" লিখলেও সরাসরি গানই যাবে
  const firstWord = (args[0] || "").toLowerCase();
  if (["now", "fast", "direct", "list"].includes(firstWord)) args = args.slice(1);

  const query = args.join(" ").trim()
    .replace(/^(song|gaan|গান)\s+/i, "")
    .replace(/\s+(song|gaan|গান)$/i, "");
  if (!query) {
    return api.sendMessage(
      "🎵 গানের নাম দাও, সরাসরি গান পাঠিয়ে দেবো।\nউদাহরণ: sing pal pal jeena",
      event.threadID,
      event.messageID
    );
  }

  react(api, "⏳", event.messageID); // সাথে সাথে রিঅ্যাকশন, যাতে বোঝা যায় কাজ চলছে

  const cacheKey = query.toLowerCase();
  let lastErr = null;

  // একটা লিংক কাজ না করলে পরের মিল-খাওয়া গানটা চেষ্টা করে
  const trySend = async (tracks) => {
    for (const track of (tracks || []).slice(0, 3)) {
      try {
        await sendSong(api, event, track);
        console.log("[SING] পাঠানো হলো:", track.title, "-", track.artist);
        cacheAudio(track); // পরেরবারের জন্য মেমোরিতে রাখি
        return track;
      } catch (e) { lastErr = e; }
    }
    return null;
  };

  // Saavn-এর সেরা মিলটাও যদি দুর্বল হয়, YouTube-এ খুঁজে মিলিয়ে দেখি —
  // যেখানে নাম বেশি মেলে সেখান থেকেই গান যাবে
  const handleTracks = async (tracks, ytChecked) => {
    const best = tracks && tracks[0];
    if (best && best._coverage < 1 && !ytChecked) {
      try {
        const ytCandidates = await Promise.race([
          searchYouTubeList(query),
          new Promise((r) => setTimeout(() => r(null), 3000)),
        ]);
        const ytBest = ytCandidates && ytCandidates[0];
        if (ytBest && ytBest._coverage > best._coverage) {
          const yt = await downloadYouTube(ytBest);
          if (await trySend([yt])) return true;
        }
      } catch (e) { lastErr = e; }
    }
    return !!(await trySend(tracks));
  };

  // ১) ক্যাশে থাকলে সাথে সাথে
  const cached = songCache.get(cacheKey);
  if (cached && Date.now() - cached.time < CACHE_TTL) {
    if (await handleTracks(cached.tracks, cached.ytChecked)) {
      react(api, "✅", event.messageID);
      return;
    }
    songCache.delete(cacheKey); // লিংক পুরনো হয়ে গেলে ফেলে দিয়ে নতুন করে খুঁজি
  }

  // ২) Saavn থেকে নাম মিলিয়ে সরাসরি
  try {
    const tracks = await searchSaavn(query);
    songCache.set(cacheKey, { tracks, time: Date.now(), ytChecked: true });
    if (songCache.size > 50) songCache.delete(songCache.keys().next().value);
    if (await handleTracks(tracks, false)) {
      react(api, "✅", event.messageID);
      return;
    }
  } catch (e) { lastErr = e; }

  // ৩) Saavn-এ না পেলে YouTube mp3 (নাম মিলিয়ে সেরাটা)
  try {
    const yt = await searchYouTubeBest(query);
    if (await trySend([yt])) {
      react(api, "✅", event.messageID);
      return;
    }
  } catch (e) { lastErr = e; }

  react(api, "❌", event.messageID);
  api.sendMessage(
    "❌ “" + query + "” গানটা পাঠাতে পারলাম না। নামটা ঠিক করে আবার চেষ্টা করো।",
    event.threadID,
    event.messageID
  );
};