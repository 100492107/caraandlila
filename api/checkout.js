/*
 * /api/checkout: starts a Stripe Checkout for The Money Reset and sends the
 * buyer to Stripe's hosted payment page. After paying, Stripe sends them to
 * /thanks?session_id=cs_..., where /api/download checks the session.
 *
 * Not used by the buy button yet: /money-reset still uses the payment link in
 * config.js. See STRIPE_INTEGRATION_TODO.md before switching.
 *
 * Settings (Vercel > Project > Settings > Environment Variables):
 *   STRIPE_SECRET_KEY  required. Needs "Checkout Sessions: Write" to create sessions.
 *   STRIPE_PRICE_ID    required. The Money Reset's price id (price_...).
 *   DOMAIN             optional. e.g. https://caraandlila.com (default: this site's address).
 */
function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "private, no-store");
  res.end(JSON.stringify(body));
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { ok: false, reason: "method" });
  const key = process.env.STRIPE_SECRET_KEY;
  const price = process.env.STRIPE_PRICE_ID || "price_..."; // TODO: set STRIPE_PRICE_ID
  if (!key || price === "price_...") return send(res, 503, { ok: false, reason: "not_set_up" });

  const domain = (process.env.DOMAIN || "https://" + req.headers.host).replace(/\/$/, "");
  const mode = "payment"; // one-off £12 template, not a subscription

  // Checkout Studio settings (fixed) plus this shop's mode, pages and price.
  // payment_method_collection is only sent for subscriptions, so it is left out here.
  const params = new URLSearchParams({
    "ui_mode": "hosted_page",
    "mode": mode,
    "billing_address_collection": "auto",
    "phone_number_collection[enabled]": "false",
    "automatic_tax[enabled]": "false",
    "allow_promotion_codes": "false",
    "submit_type": "auto",
    "integration_identifier": "hosted_web_0001",
    "origin_context": "web",
    "success_url": domain + "/thanks?session_id={CHECKOUT_SESSION_ID}",
    "cancel_url": domain + "/money-reset",
    "line_items[0][price]": price,
    "line_items[0][quantity]": "1"
  });

  let r;
  try {
    r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/x-www-form-urlencoded" },
      body: params
    });
  } catch (e) {
    return send(res, 502, { ok: false, reason: "stripe_unreachable" });
  }
  const session = await r.json().catch(() => ({}));
  if (!r.ok || !session.url) {
    console.error("Checkout Session failed:", r.status, session.error && session.error.message);
    return send(res, 502, { ok: false, reason: "stripe_error" });
  }

  res.statusCode = 303;
  res.setHeader("Location", session.url);
  res.setHeader("Cache-Control", "private, no-store");
  res.end();
};
