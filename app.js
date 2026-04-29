// ====== SETUP ======
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

// ====== CLIENT CONFIG ======
const client = new Client({
  authStrategy: new LocalAuth({
    clientId: "single-send-session",
    dataPath: "./sessions",
  }),
  puppeteer: {
    headless: false, // first time login QR
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

// ====== FUNCTION: SEND MESSAGE ======
async function sendMessage(number, message) {
  try {
    const num = number.replace("+", "");

    // check if number exists on WhatsApp
    const isRegistered = await client.isRegisteredUser(num);

    if (!isRegistered) {
      console.log("❌ Number not on WhatsApp:", number);
      return;
    }

    const chatId = num + "@c.us";

    await client.sendMessage(chatId, message);
    console.log("✅ Message sent to:", number);
  } catch (err) {
    console.log("❌ Error sending message:", err.message);
  }
}

// ====== QR CODE LOGIN ======
client.on("qr", (qr) => {
  console.log("📱 Scan this QR code:");
  qrcode.generate(qr, { small: true });
});

// ====== READY EVENT ======
client.on("ready", async () => {
  console.log("✅ WhatsApp Connected!");

  // 🔥 CHANGE NUMBER & MESSAGE HERE
  const number = "+918081238948";
  const message = `Hello 🚀
This is a test message from your bot 🤖`;

  await sendMessage(number, message);
});

// ====== START CLIENT ======
client.initialize();
