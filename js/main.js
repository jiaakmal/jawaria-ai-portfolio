(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- theme toggle (remembered) ---------- */
  try { var saved = localStorage.getItem("theme"); if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
  document.getElementById("themeBtn").addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    var next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- mobile menu ---------- */
  var links = document.getElementById("links"), burger = document.getElementById("burger");
  burger.addEventListener("click", function () {
    var open = links.getAttribute("data-open") === "true";
    links.setAttribute("data-open", open ? "false" : "true");
    burger.setAttribute("aria-expanded", open ? "false" : "true");
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { links.setAttribute("data-open", "false"); burger.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- typed role ---------- */
  var roles = ["AI engineer", "LLM & agents developer", "AI search & tool calling", "Full-stack AI developer", "Prompt engineer"];
  var ri = 0, ci = roles[0].length, del = false, typed = document.getElementById("typed");
  function type() {
    var r = roles[ri];
    if (!del) { ci++; if (ci > r.length) { del = true; setTimeout(type, 1500); return; } }
    else { ci--; if (ci === 0) { del = false; ri = (ri + 1) % roles.length; r = roles[ri]; } }
    typed.textContent = r.slice(0, ci) || " ";
    setTimeout(type, del ? 40 : 80);
  }
  if (!reduce) setTimeout(function () { del = true; type(); }, 2200);

  /* ---------- marquee + waveform ---------- */
  var mq = document.getElementById("mq"); mq.innerHTML += mq.innerHTML;
  var wf = document.getElementById("wavef"), h = "";
  for (var i = 0; i < 34; i++) {
    var hh = 20 + Math.round(Math.abs(Math.sin(i * 1.7)) * 80);
    h += '<i style="height:' + hh + '%;animation-delay:' + (-i * 0.09).toFixed(2) + 's"></i>';
  }
  wf.innerHTML = h;

  /* ---------- real images: load data-img files if they exist ---------- */
  document.querySelectorAll("[data-img]").forEach(function (box) {
    var img = new Image();
    img.className = "real";
    img.alt = box.getAttribute("data-alt") || "";
    img.onload = function () {
      box.appendChild(img);
      box.classList.add("has-img");
      if (!box.hasAttribute("data-nozoom")) img.addEventListener("click", function () { openLightbox(img.src, img.alt); });
    };
    img.src = box.getAttribute("data-img");
  });

  /* ---------- POS screenshot language switch (English / Arabic) ---------- */
  var langBtns = document.querySelectorAll(".lang-sw button");
  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.dataset.lang;
      langBtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      document.querySelectorAll("[data-tpl]").forEach(function (box) {
        var src = box.getAttribute("data-tpl").replace("{lang}", lang);
        box.setAttribute("data-img", src);
        var img = box.querySelector("img.real");
        if (img) img.src = src;
      });
    });
  });

  /* ---------- demo video player ---------- */
  var vd = document.getElementById("vd"), vdVideo = document.getElementById("vdVideo");
  function closeVideo() { vdVideo.pause(); vdVideo.removeAttribute("src"); vdVideo.load(); if (vd.open) vd.close(); }
  document.querySelectorAll(".demo-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      document.getElementById("vdTitle").textContent = b.dataset.title;
      vdVideo.poster = b.dataset.poster || "";
      vdVideo.src = b.dataset.video;
      if (typeof vd.showModal === "function") vd.showModal(); else vd.setAttribute("open", "");
      var pr = vdVideo.play(); if (pr && pr.catch) pr.catch(function () {});
    });
  });
  document.getElementById("vdClose").addEventListener("click", closeVideo);
  vd.addEventListener("click", function (e) { if (e.target === vd) closeVideo(); });
  vd.addEventListener("cancel", function (e) { e.preventDefault(); closeVideo(); });

  /* ---------- lightbox ---------- */
  function openLightbox(src, alt) {
    var lb = document.createElement("div");
    lb.className = "lb";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-label", alt || "Image");
    lb.innerHTML = '<img alt=""><button type="button" aria-label="Close">✕</button>';
    lb.querySelector("img").src = src;
    lb.querySelector("img").alt = alt || "";
    function close() { lb.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape") close(); }
    lb.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    document.body.appendChild(lb);
    lb.querySelector("button").focus();
  }

  /* ---------- skill rings (full at rest) ---------- */
  var C = 2 * Math.PI * 45;
  var ringEls = document.querySelectorAll(".ring-c .val");
  ringEls.forEach(function (c) { c.style.strokeDasharray = C; c.style.strokeDashoffset = C * (1 - c.dataset.p / 100); });

  /* ---------- scroll animations ---------- */
  if ("IntersectionObserver" in window && !reduce) {
    var rv = [].slice.call(document.querySelectorAll(".rv"));
    var vh = window.innerHeight || 800;
    rv.forEach(function (e) { if (e.getBoundingClientRect().top > vh) e.classList.add("pre"); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.remove("pre"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (e) { io.observe(e); });

    var co = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = en.target, t = +n.dataset.count, s = null;
        function st(ts) { if (!s) s = ts; var p = Math.min((ts - s) / 1200, 1); n.textContent = Math.round(t * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(st); }
        requestAnimationFrame(st); co.unobserve(n);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-count]").forEach(function (n) { co.observe(n); });

    var sk = document.querySelector(".skills");
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        sk.classList.add("go");
        ringEls.forEach(function (c) {
          c.style.transition = "none"; c.style.strokeDashoffset = C; c.getBoundingClientRect();
          c.style.transition = ""; c.style.strokeDashoffset = C * (1 - c.dataset.p / 100);
        });
        so.disconnect();
      });
    }, { threshold: 0.2 });
    so.observe(sk);

    var secs = ["about", "ai", "skills", "experience", "projects", "highlights", "contact"].map(function (id) { return document.getElementById(id); });
    var no = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) links.querySelectorAll("a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { no.observe(s); });
  }

  /* ---------- project filters ---------- */
  var btns = document.querySelectorAll(".filters button"), cards = document.querySelectorAll("#pjGrid .pj");
  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.dataset.f;
      btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      cards.forEach(function (c) { c.hidden = !(f === "all" || c.dataset.c.split(" ").indexOf(f) > -1); c.classList.remove("pre"); });
    });
  });

  /* ---------- 3D tilt on project cards ---------- */
  if (!reduce && matchMedia("(hover:hover)").matches) {
    cards.forEach(function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = "perspective(900px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg) translateY(-6px)";
      });
      c.addEventListener("mouseleave", function () { c.style.transform = ""; });
    });
  }

  /* ---------- copy email ---------- */
  document.getElementById("copyMail").addEventListener("click", function () {
    var b = this, el = document.getElementById("mail"), t = el.textContent;
    function sel() { var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "Selected"; }
    try { navigator.clipboard.writeText(t).then(function () { b.textContent = "Copied"; }, sel); } catch (e) { sel(); }
  });

  /* ---------- contact form: opens the visitor's email app ---------- */
  document.getElementById("cf").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("cfName").value.trim();
    var from = document.getElementById("cfEmail").value.trim();
    var kind = document.getElementById("cfType").value;
    var msg = document.getElementById("cfMsg").value.trim();
    var subject = kind + " · from " + name;
    var body = msg + "\n\n" + name + "\n" + from;
    window.location.href = "mailto:learningwithjawaria@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    document.getElementById("cfOk").hidden = false;
  });

  /* ---------- live GitHub data for jiaakmal (falls back to the numbers in the HTML) ---------- */
  var COLORS = { JavaScript: "#f1e05a", TypeScript: "#3178c6", HTML: "#e34c26", CSS: "#563d7c", Python: "#3572A5" };
  fetch("https://api.github.com/users/jiaakmal/repos?per_page=100")
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (repos) {
      if (!Array.isArray(repos) || !repos.length) return;
      document.getElementById("ghRepos").textContent = repos.length;
      var sr = document.getElementById("statRepos"); sr.dataset.count = repos.length; sr.textContent = repos.length;
      var first = repos.reduce(function (m, r) { return r.created_at < m ? r.created_at : m; }, repos[0].created_at);
      document.getElementById("ghSince").textContent = first.slice(0, 4);
      var counts = {}, total = 0;
      repos.forEach(function (r) { if (r.language) { counts[r.language] = (counts[r.language] || 0) + 1; total++; } });
      if (!total) return;
      var list = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).slice(0, 5);
      var bar = "", key = "";
      list.forEach(function (l) {
        var p = Math.round(counts[l] / total * 100), c = COLORS[l] || "#8b93a7";
        bar += '<i style="width:' + p + '%;background:' + c + '"></i>';
        key += '<span><i style="background:' + c + '"></i>' + l + " " + p + "%</span>";
      });
      document.getElementById("ghLangs").innerHTML = bar;
      document.getElementById("ghLangKey").innerHTML = key;
    })
    .catch(function () {});

  document.getElementById("yr").textContent = new Date().getFullYear();
})();
