import express from "express";
import { WebcastPushConnection } from "tiktok-live-connector";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config(); // تحميل متغيرات البيئة من ملف .env

const app = express();
const PORT = process.env.PORT || 3000;

// مفتاح OpenAI من متغيّر بيئة
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,

  OPENAI_API_KEY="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";

});

// اسم حساب تيك توك بدون @
const tiktokUsername = "elpacozz";

const tiktok = new WebcastPushConnection(tiktokUsername);

tiktok.connect().then(() => {
  console.log(`متصل على تيك توك: ${tiktokUsername}`);
}).catch(err => console.error("خطأ بالاتصال بـ TikTok:", err));

tiktok.on("chat", async (data) => {
  try {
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
    
    // هنا ممكن تضيف وظيفة لإرسال الرد للـ TikTok إذا بدك
    // tiktok.sendMessage(reply);
  } catch (error) {
    console.error("خطأ بالمعالجة:", error);
  }
});

app.get("/", (req, res) => {
  res.send("بوت باكو AI شغال 🚀");
});

app.listen(PORT, () => console.log(`السيرفر شغال على البورت ${PORT}`));
