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
