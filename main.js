(function () {
  "use strict";
  var cfg = window.INVITE || {};
  var DATE_TEXT = "Monday, 14 December 2026";
  var PLACE = "Polar Ice Cream, Ballito";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };

  // ----- Personalise from config -----
  var time = cfg.TIME || "17:30";
  $("timeValue").textContent = time;
  if (cfg.HER_NAME) {
    var els = document.querySelectorAll(".her-name");
    for (var i = 0; i < els.length; i++) els[i].textContent = " " + cfg.HER_NAME;
  }

  // ----- Envelope -----
  var screen = $("envelopeScreen"), openBtn = $("openBtn");
  function openEnvelope() {
    openBtn.classList.add("open");
    openBtn.setAttribute("aria-label", "Message opened");
    setTimeout(function () {
      screen.classList.add("gone");
      screen.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      var h = document.querySelector(".hero h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    }, reduce ? 50 : 1500);
  }
  if (screen && getComputedStyle(screen).display !== "none") {
    document.body.style.overflow = "hidden";
    openBtn.focus();
    openBtn.addEventListener("click", openEnvelope, { once: true });
  }

  // ----- Scroll reveal -----
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // ----- Photo reveal -----
  var pol = $("polaroid");
  pol.addEventListener("click", function () {
    var on = pol.classList.toggle("revealed");
    pol.setAttribute("aria-expanded", String(on));
  });

  // ----- Responses -----
  var reply = $("reply");
  var timePart = /^\[.*\]$/.test(time) ? "" : " at " + time;
  var who = cfg.HER_NAME ? " " + cfg.HER_NAME : "";
  var signoff = cfg.YOUR_NAME ? "" : "";

  var RESPONSES = {
    yes: {
      emoji: "🎉",
      title: "Yay! It’s officially a date 🍦",
      text: "You just made my whole week. " + DATE_TEXT + ", " + PLACE + ". I’ll be the one who’s overdressed and excited.",
      message: "Hi" + (cfg.YOUR_NAME ? " " + cfg.YOUR_NAME : "") + "! I got your invitation 🍦 Yes, let’s make it a date: " +
        DATE_TEXT + ", " + PLACE + timePart + ". I’m looking forward to it!"
    },
    later: {
      emoji: "💙",
      title: "That sounds perfect",
      text: "Honestly, I’m just happy you’d like to. Pick whichever day suits you and we’ll make it work. The ice cream isn’t going anywhere.",
      message: "Hi" + (cfg.YOUR_NAME ? " " + cfg.YOUR_NAME : "") + "! I got your invitation 🍦 I’d love to, but can we choose another day? " +
        "These days work for me: ____"
    }
  };

  function isPlaceholder(v) { return !v || /^\[.*\]$/.test(v); }

  function show(kind) {
    var r = RESPONSES[kind];
    $("replyEmoji").textContent = r.emoji;
    $("replyTitle").textContent = r.title;
    $("replyText").textContent = r.text;
    var enc = encodeURIComponent(r.message);
    var digits = String(cfg.PHONE || "").replace(/\D/g, "");
    $("sendWa").href = isPlaceholder(cfg.PHONE) ? "#" : "https://wa.me/" + digits + "?text=" + enc;
    $("sendMail").href = "mailto:" + (cfg.EMAIL || "") + "?subject=" +
      encodeURIComponent(kind === "yes" ? "Yes to the ice cream date 🍦" : "About the ice cream date 🍦") + "&body=" + enc;
    reply.hidden = false;
    reply.focus({ preventScroll: true });
    reply.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    if (kind === "yes" && !reduce) confetti();
  }
  $("btnYes").addEventListener("click", function () { show("yes"); });
  $("btnLater").addEventListener("click", function () { show("later"); });

  // Warn the owner (console only) if config wasn't filled in
  if (isPlaceholder(cfg.PHONE) || isPlaceholder(cfg.EMAIL)) {
    console.warn("[Invite] Remember to set PHONE and EMAIL in js/config.js before sharing.");
  }

  // ----- Tiny confetti (hearts + sprinkles), skipped for reduced motion -----
  function confetti() {
    var colors = ["#c8283a", "#1f4fa3", "#ff9fb5", "#e0a53c", "#5a3a2e"];
    for (var i = 0; i < 28; i++) {
      var s = document.createElement("span");
      var heart = i % 3 === 0;
      s.setAttribute("aria-hidden", "true");
      s.textContent = heart ? "♥" : "";
      s.style.cssText = "position:fixed;left:" + (10 + Math.random() * 80) + "vw;top:-20px;z-index:60;pointer-events:none;" +
        "color:" + colors[i % colors.length] + ";font-size:" + (14 + Math.random() * 14) + "px;" +
        (heart ? "" : "width:6px;height:16px;border-radius:3px;background:" + colors[i % colors.length] + ";");
      document.body.appendChild(s);
      var dx = (Math.random() - 0.5) * 160, rot = Math.random() * 540;
      var a = s.animate([
        { transform: "translate(0,0) rotate(0)", opacity: 1 },
        { transform: "translate(" + dx + "px," + (window.innerHeight + 40) + "px) rotate(" + rot + "deg)", opacity: 0.9 }
      ], { duration: 2200 + Math.random() * 1600, easing: "cubic-bezier(.2,.6,.4,1)", delay: Math.random() * 400 });
      a.onfinish = (function (el) { return function () { el.remove(); }; })(s);
    }
  }
})();
