/*
 * Loads the Sender (sender.net) sign-up form into any
 * <div class="sender-form-field" data-sender-form-id="..."> on the page.
 * Form: "Money reset sign-up (website)" in Sender. Edit its wording in Sender, not here.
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
    "h2.theme-h2{font-family:'DM Serif Display',Georgia,serif!important;font-weight:400!important;color:#0b0b0b!important;font-size:clamp(28px,7vw,36px)!important;line-height:1.04!important;letter-spacing:-.01em!important}" +
    ".theme-body_text,.theme-body_text p{color:#4a4a4a!important;font-size:16px!important;line-height:1.55!important}" +
    ".fb-field__label,.fb-choice{color:#0b0b0b!important;font-weight:600!important}" +
    ".fb-field__required,.fb-choice a{color:#e0106f!important}" +
    "input.fb-field__control{border:2px solid #0b0b0b!important;border-radius:0!important;min-height:50px!important;font-size:16px!important;background:#fff!important}" +
    "input.fb-field__control:focus{outline:3px solid #ff2e88!important;outline-offset:1px!important}" +
    "a.sender-block-button{background:#ff2e88!important;border:2px solid #0b0b0b!important;border-radius:99px!important;min-height:54px!important;box-shadow:4px 4px 0 #0b0b0b!important}" +
    "a.sender-block-button,a.sender-block-button p,a.sender-block-button span{color:#0b0b0b!important;font-weight:800!important;text-transform:uppercase!important;letter-spacing:.03em!important;font-size:15px!important;white-space:nowrap!important}" +
    "a.sender-block-button:hover{background:#fff!important}";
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
