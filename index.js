import express from "express";
import TikTokLiveConnection from "tiktok-live-connector";
import OpenAI from "openai";

const app = express();
const PORT = process.env.PORT || 3000;

// مفتاح OpenAI (حط مفتاحك كمتغيّر بيئة)
const openai = new OpenAI({ apiKey: process.env.OPENAI_KEY });

// اسم حساب تيك توك بدون @
const tiktokUsername = "YOUR_TIKTOK_USERNAME";

const tiktok = new TikTokLiveConnection(tiktokUsername);
tiktok.connect();

tiktok.on("chat", async (data) => {
  const username = data.uniqueId;
  const message = data.comment;

  console.log(`${username}: ${message}`);

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "أنت باكو، مساعد AI لبناني مهضوم وذكي." },
      { role: "user", content: message },
    ],
  });

  const reply = response.choices[0].message.content;
  console.log(`باكو AI: ${reply}`);
});

app.get("/", (req, res) => {
  res.send("بوت باكو AI شغال 🚀");
});

app.listen(PORT, () => console.log(`السيرفر شغال على البورت ${PORT}`));
