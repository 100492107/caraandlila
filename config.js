/*
 * Cara & Lila site settings. Joe edits this file; nothing here is secret.
 *
 * amazonAssociate: set to true ONLY once you are accepted into Amazon
 *   Associates UK. It adds the line Amazon requires to every page footer.
 *
 * emailFormAction: the sign-up address of your Kit form. Leave it "" until
 *   the form exists: the sign-up then shows "Opening soon" and collects nothing.
 *   To get it: in Kit, Grow > Landing Pages & Forms > your form > Publish >
 *   HTML. Copy the address in action="..." It looks like
 *   https://app.kit.com/forms/1234567/subscriptions
 * emailFieldName: Kit's forms call the email field "email_address".
 *   Check it matches name="..." on the email box in Kit's HTML.
 *
 * moneyReset: the paid template on /money-reset.
 *   buyUrl: your Stripe payment link (https://buy.stripe.com/...). Leave it ""
 *     until Stripe is set up: the page then says "On sale soon" and sells nothing.
 *   price: what the page shows. Make it match the price in Stripe exactly.
 */
window.CL_CONFIG = {
  amazonAssociate: true,
  emailFormAction: "https://app.kit.com/forms/10306949/subscriptions",
  emailFieldName: "email_address",
  moneyReset: {
    buyUrl: "https://buy.stripe.com/6oUdRbcco3l7eeJgv1fUQ00",
    price: "£12"
  },
  social: {
    tiktok: "https://www.tiktok.com/@caraandlila",
    instagram: "https://www.instagram.com/caraandlila/",
    youtube: "https://www.youtube.com/@caraandlila",
    x: "https://x.com/CaraandLila",
    // Check: the Facebook page address has a double "d" (caraanddlila).
    facebook: "https://www.facebook.com/caraanddlila/"
  }
};
