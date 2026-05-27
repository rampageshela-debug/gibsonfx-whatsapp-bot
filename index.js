require("dotenv").config();
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// 🔐 ENV VARIABLES (set these in Render)
const TOKEN = process.env.TOKEN;
const PHONE_ID = process.env.PHONE_ID;

// =====================================================
// ✅ WEBHOOK VERIFICATION (IMPORTANT)
// =====================================================
app.get("/webhook", (req, res) => {
  const VERIFY_TOKEN = "gibsonfx123"; // you can change this

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("✅ Webhook verified");
    return res.status(200).send(challenge);
  } else {
    return res.sendStatus(403);
  }
});

// =====================================================
// 🤖 MAIN BOT LOGIC
// =====================================================
app.post("/webhook", async (req, res) => {
  try {
    const msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

    if (!msg) return res.sendStatus(200);

    const from = msg.from;
    const text = msg.text?.body?.toLowerCase();

    let reply = "";

    // ================= MENU =================
    if (text === "menu" || text === "hi" || text === "start") {
      reply = `🔥 GIBSONFX ACADEMY

Welcome Trader 📊

1️⃣ Signals
2️⃣ Mentorship
3️⃣ AI Analysis
4️⃣ VIP
5️⃣ Contact Admin

Type a number to continue...`;
    }

    // ================= SIGNALS =================
    else if (text === "1") {
      reply = `📊 FREE SIGNALS

Gold (XAUUSD)
Volatility 75

⚠️ Delayed signals

Reply VIP to unlock real-time signals 💎`;
    }

    // ================= MENTORSHIP =================
    else if (text === "2") {
      reply = `🎓 MENTORSHIP PROGRAM

✔ Beginner to Pro
✔ Live trading sessions
✔ Strategy + Psychology

Reply START to enroll 🚀`;
    }

    // ================= AI =================
    else if (text === "3") {
      reply = `🤖 AI MARKET ANALYSIS

Sending sample insight...

📈 Gold Trend: Bullish
📊 Entry Zone: 2320 - 2325
🎯 TP: 2335
🛑 SL: 2310

⚠️ Demo only

Reply VIP for real AI signals 💎`;
    }

    // ================= VIP =================
    else if (text === "4" || text === "vip") {
      reply = `💎 VIP ACCESS

✔ Real-time signals
✔ Boom & Crash sniper entries
✔ Volatility 75 scalping
✔ Private mentorship

💰 Price: $50 / Month

Reply PAY to join`;
    }

    // ================= PAYMENT =================
    else if (text === "pay") {
      reply = `💳 PAYMENT DETAILS

M-PESA:
Number: 0748275015
Name: GIBSONFX

After payment, send screenshot ✅`;
    }

    // ================= ADMIN =================
    else if (text === "5") {
      reply = `📞 CONTACT ADMIN

WhatsApp: +254748275015

We respond fast ⚡`;
    }

    // ================= DEFAULT =================
    else {
      reply = "👋 Welcome to GIBSONFX. Type MENU to start.";
    }

    // =====================================================
    // 📤 SEND MESSAGE BACK TO WHATSAPP
    // =====================================================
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
  } catch (error) {
    console.error("❌ ERROR:", error.response?.data || error.message);
    res.sendStatus(500);
  }
});

// =====================================================
// 🚀 START SERVER
// =====================================================
app.listen(3000, () => {
  console.log("🚀 GIBSONFX BOT RUNNING");
});
