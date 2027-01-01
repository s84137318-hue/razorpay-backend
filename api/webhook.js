const crypto = require("crypto");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();

  const secret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
  const signature = req.headers["x-razorpay-signature"] || "";
  const rawBody = JSON.stringify(req.body || {});
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");

  if (secret && signature !== expected) {
    return res.status(400).json({ error: "Invalid signature" });
  }

  const event = req.body?.event;
  return res.status(200).json({ received: true, event });
};
