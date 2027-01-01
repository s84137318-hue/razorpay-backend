const Razorpay = require("razorpay");

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const trialDays = Number(req.body?.trialDays || 1);
    const startAt = Math.floor(Date.now() / 1000) + trialDays * 24 * 60 * 60;

    const sub = await razorpay.subscriptions.create({
      plan_id: process.env.RAZORPAY_PLAN_ID,
      total_count: 52,
      quantity: 1,
      customer_notify: 1,
      start_at: startAt,
      addons: [
        {
          item: {
            name: "Trial Activation",
            amount: 500,
            currency: "INR",
          },
        },
      ],
    });

    return res.status(200).json({ subscription_id: sub.id, key_id: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Failed to create subscription" });
  }
};
