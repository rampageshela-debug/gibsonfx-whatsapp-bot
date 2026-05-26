require("dotenv").config();
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const TOKEN = process.env.TOKEN;
const PHONE_ID = process.env.PHONE_ID;

app.post("/webhook", async (req, res) => {
  const msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

  if (!msg) return res.sendStatus(200);

  const from = msg.from;
  const text = msg.text?.body?.toLowerCase();

  let reply = "";

  if (text === "menu") {
    reply = `🔥 GIBSONFX ACADEMY

1️⃣ Signals
2️⃣ Mentorship
3️⃣ AI Analysis
4️⃣ VIP`;
  }

  else if (text === "1") {
    reply = "📊 Free Signals: Gold & Volatility 75 (Delayed)";
  }

  else if (text === "2") {
    reply = "🎓 Mentorship: Learn forex step-by-step";
  }

  else if (text === "3") {
    reply = "🤖 AI Analysis coming soon...";
  }

  else if (text === "4") {
    reply = "💎 VIP Access: Contact admin to unlock";
  }

  else {
    reply = "👋 Welcome to GIBSONFX. Type MENU to start.";
  }

  await axios.post(
    `https://graph.facebook.com/v18.0/${PHONE_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to: from,
      text: { body: reply }
    },
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json"
      }
    }
  );

  res.sendStatus(200);
});

app.listen(3000, () => console.log("GIBSONFX BOT RUNNING 🚀"));
