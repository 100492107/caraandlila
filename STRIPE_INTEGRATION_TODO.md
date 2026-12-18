# Stripe Checkout: what's left to do

This is the one list of remaining steps for the new Checkout endpoint. Until they're done, nothing changes for buyers: the **Buy** button on /money-reset still uses the live payment link in [config.js](config.js), and that keeps working.

## Values to Replace

The following values are placeholders and must be updated before going live.

**Files containing placeholders:**
- [api/checkout.js](api/checkout.js)

| Field | Current Value | What to Set |
|-------|--------------|-------------|
| mode | payment | Keep "payment": The Money Reset is a one-off £12 purchase. Use "subscription" only for a recurring product. |
| success_url | `{DOMAIN}/thanks?session_id={CHECKOUT_SESSION_ID}` | Already this site's real thanks page, which /api/download checks. Keep the `{CHECKOUT_SESSION_ID}` template. Set `DOMAIN` (below) if the site's address isn't the right one. |
| cancel_url | `{DOMAIN}/money-reset` | Already the real product page. Change it only if you want buyers sent somewhere else. |
| line_items[].price | `price_...` (from the `STRIPE_PRICE_ID` variable) | The Money Reset's live Price ID. In Stripe: Product catalogue > The Money Reset > the £12 price > copy the id that starts `price_`. Add it to Vercel as `STRIPE_PRICE_ID`. Until you do, the endpoint answers "not set up" and charges nothing. |

## Configured Parameters

These parameters were configured in Checkout Studio and are already set correctly.

**Files containing these parameters:**
- [api/checkout.js](api/checkout.js)

| Parameter | Value |
|-----------|-------|
| ui_mode | hosted_page |
| billing_address_collection | auto |
| phone_number_collection | { enabled: false } |
| automatic_tax | { enabled: false } |
| allow_promotion_codes | false |
| payment_method_collection | always (only sent for subscriptions, so it's left out for this one-off sale) |
| submit_type | auto |
| integration_identifier | hosted_web_0001 |
| origin_context | web |

**About `ui_mode`:** the site calls Stripe's API directly with `fetch`, not through a Stripe library, so no library version decides this. `hosted_page` is the newer name, and `hosted` is the older one. If Stripe refuses `hosted_page` when you test, your account's API version is older: change it to `hosted` in [api/checkout.js](api/checkout.js), or update the API version in Stripe (Developers > API version).

## Setup

All of this is in Vercel > Project (caraandlila) > Settings > Environment Variables. Redeploy after any change.

1. **`STRIPE_SECRET_KEY`** (already set). Today it only needs to *read* sessions, for the download. Creating a session needs more: if it's a restricted key, edit it in Stripe (Developers > API keys) and set **Checkout Sessions** to **Write**.
2. **`STRIPE_PRICE_ID`** (new). See the table above.
3. **`DOMAIN`** (optional), e.g. `https://caraandlila.com`. If it's missing, the endpoint uses whatever address the buyer came in on.
4. **Check `STRIPE_PAYMENT_LINKS`.** If this is set, /api/download unlocks only purchases made through those payment links. A purchase through /api/checkout has no payment link, so the buyer would be **refused the download**. Before switching the button, either remove that variable or change the download check to accept your price too. The download check is generated from `caig-app/cl/products/money-reset/shop/download.template.js`, so any change goes there.

No new packages are needed: the endpoint uses Node's built-in `fetch`, like /api/download.

## New files

- `api/checkout.js`: the endpoint. A POST to `/api/checkout` creates a Checkout Session and redirects to Stripe.
- `STRIPE_INTEGRATION_TODO.md`: this list.

## How it works

1. The buyer submits a form that POSTs to `/api/checkout`.
2. The endpoint asks Stripe for a Checkout Session for one Money Reset and redirects the buyer to Stripe's hosted payment page.
3. After paying, Stripe sends them to `/thanks?session_id=cs_...`.
4. The thanks page asks `/api/download` to check that session is paid, then gives them the zip.

**Switching the Buy button over** (only once steps 1 to 4 are done and tested): on /money-reset, replace the payment-link button with:

```html
<form action="/api/checkout" method="POST"><button type="submit">Buy</button></form>
```

Or keep the payment link. It already does the same job, and you don't need this endpoint unless you want the Checkout Studio settings.

## Testing

Use **test mode**: a test secret key (`sk_test_...`) and a test price, ideally on a Vercel Preview deployment, never the live key.

- Card that pays: **4242 4242 4242 4242**, any future expiry date, any 3-digit CVC, any postcode.
- Card that's declined: **4000 0000 0000 0002**.
- Card that asks for extra checks (3D Secure): **4000 0025 0000 3155**.

More test cards: https://docs.stripe.com/testing

## Next steps

- **Fulfilment:** today the download is checked when the buyer lands on /thanks. If you want an email receipt or a record of every sale, add a `checkout.session.completed` webhook later. It's not needed for the download to work.
- **Payment emails:** turn on "Successful payments" emails in Stripe (Settings > Customer emails). This was already on your to-do list.
- **Orders:** every sale is listed in Stripe > Payments.

## Resources

- https://support.stripe.com
- https://docs.stripe.com/mcp
