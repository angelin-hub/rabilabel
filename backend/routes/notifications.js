const express = require("express");
const { requireAdmin } = require("../middleware/auth");

const router = express.Router();

const ONESIGNAL_APP_ID = "2e575983-41f5-4812-9d67-1bceddc88146";
const ONESIGNAL_API_KEY = process.env.ONESIGNAL_API_KEY;

router.post("/send", requireAdmin, async (req, res) => {
  try {
    const { title, message, url } = req.body || {};

    if (!title || !message) {
      return res.status(400).json({ error: "Title and message are required" });
    }

    if (!ONESIGNAL_API_KEY) {
      return res.status(500).json({ error: "OneSignal API key not configured" });
    }

    const payload = {
      app_id: ONESIGNAL_APP_ID,
      included_segments: ["Total Subscriptions"],
      headings: { en: title },
      contents: { en: message },
      url: url || "https://rabislabel.netlify.app/shop",
      chrome_web_icon: "https://rabislabel.netlify.app/favicon.ico",
    };

    const response = await fetch("https://onesignal.com/api/v1/notifications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Key ${ONESIGNAL_API_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(400).json({ error: data.errors?.[0] || "Failed to send notification" });
    }

    return res.json({ success: true, recipients: data.recipients, id: data.id });
  } catch (err) {
    console.error("Notification error:", err);
    return res.status(500).json({ error: String(err) });
  }
});

module.exports = router;
