/*
 * Loads the Sender (sender.net) sign-up form into any
 * <div class="sender-form-field" data-sender-form-id="..."> on the page.
 * Form: "True stories sign-up (website)" in Sender. Edit its wording in Sender, not here.
 * This is Sender's own loader snippet, kept in a file.
 */
(function (w, d) {
  if (!d.querySelector(".sender-form-field")) return;
  w.Sender = "sender";
  w.sender = w.sender || function () { (w.sender.q = w.sender.q || []).push(arguments); };
  w.sender.l = 1 * new Date();
  var a = d.createElement("script");
  a.async = 1;
  a.src = "https://cdn.sender.net/accounts_resources/universal.js";
  d.head.appendChild(a);
  w.sender("362434606a6159");
})(window, document);

/*
 * Brand skin: Sender draws the form inside a shadow root, so page CSS can't reach it.
 * Once the form appears, add our colours and fonts inside it. Wording still lives in Sender.
 */
(function (d) {
  if (!d.querySelector(".sender-form-field")) return;
  var css = (d.querySelector(".sender-form-field[data-skin-compact]") ? "h2.theme-h2,.theme-body_text{display:none!important}" : "") +
    "main.sender-main{background:transparent!important;padding:0!important;max-width:none!important;border:0!important;box-shadow:none!important}" +
    "h2.theme-h2{font-family:Inter,system-ui,sans-serif!important;font-weight:800!important;color:#2a0a11!important;font-size:clamp(28px,7vw,36px)!important;line-height:1!important;letter-spacing:-.04em!important}" +
    ".theme-body_text,.theme-body_text p{color:#4a4a4a!important;font-size:16px!important;line-height:1.55!important}" +
    ".fb-field__label,.fb-choice{color:#2a0a11!important;font-weight:600!important;font-family:Inter,system-ui,sans-serif!important}" +
    ".fb-field__required,.fb-choice a{color:#5c0c1b!important}" +
    "input.fb-field__control{border:1.5px solid #dcc4be!important;border-radius:14px!important;min-height:52px!important;font-size:16px!important;background:#fffdf9!important}" +
    "input.fb-field__control:focus{outline:3px solid #7a1226!important;outline-offset:1px!important;border-color:#7a1226!important}" +
    "a.sender-block-button{background:#7a1226!important;border:0!important;border-radius:99px!important;min-height:56px!important;box-shadow:none!important}" +
    "a.sender-block-button,a.sender-block-button p,a.sender-block-button span{color:#fff!important;font-family:Inter,system-ui,sans-serif!important;font-weight:700!important;text-transform:none!important;letter-spacing:0!important;font-size:17px!important;white-space:nowrap!important}" +
    "a.sender-block-button:hover{background:#5c0c1b!important}";
  var tries = 0;
  (function skin() {
    var host = d.querySelector(".sender-form-v2");
    var root = host && host.shadowRoot;
    if (root && root.querySelector("main")) {
      var add = function () { if (!root.getElementById("cl-skin")) { var s = d.createElement("style"); s.id = "cl-skin"; s.textContent = css; root.appendChild(s); } };
      add();
      // Sender redraws the form (after sign-up, on resize), so put the skin back if it goes.
      new MutationObserver(add).observe(root, { childList: true });
      return;
    }
    if (++tries < 60) setTimeout(skin, 250);
  })();
})(document);
