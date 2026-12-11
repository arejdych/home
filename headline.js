(function () {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var css = document.createElement("style");
  css.textContent =
    ".hl-w{display:inline-block;white-space:nowrap}" +
    ".hl-c{display:inline-block;opacity:0;filter:blur(10px);transform:translateY(.12em);" +
    "transition:opacity .55s ease,filter .6s ease,transform .6s cubic-bezier(.2,.7,.2,1);" +
    "transition-delay:calc(var(--i)*26ms)}" +
    ".hl-in .hl-c{opacity:1;filter:blur(0);transform:none}" +
    "h1.h1 .hl-c{filter:blur(16px);transform:translateY(.2em);transition-duration:1s,1.1s,1.1s;transition-delay:calc(.05s + var(--i)*55ms)}" +
    "h1.h1.hl-in .hl-c{filter:blur(0);transform:none}" +
    ".hero-h1 .hl-c{filter:blur(16px);transform:translateY(.2em);transition-duration:1s,1.1s,1.1s;transition-delay:calc(.05s + var(--i)*55ms)}" +
    ".hero-h1 .hh-b .hl-c{transition-delay:calc(.9s + var(--i)*55ms)}" +
    ".hero-h1 .hl-in .hl-c,.hero-h1 .hl-c.hl-in,.hero-h1 .hh-a.hl-in .hl-c,.hero-h1 .hh-b.hl-in .hl-c{filter:blur(0);transform:none}" +
    ".role .hl-c{filter:blur(4px);transform:translateY(.7em);transition-duration:.7s,.7s,.7s;transition-delay:calc(.1s + var(--i)*45ms)}" +
    ".role.hl-in .hl-c{filter:blur(0);transform:none}";
  document.head.appendChild(css);

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var t = e.target;
      void t.offsetWidth;
      var go = function () {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { t.classList.add("hl-in"); });
        });
      };
      var f = document.fonts && document.fonts.ready;
      if (f) Promise.race([f, new Promise(function (r) { setTimeout(r, 400); })]).then(go);
      else go();
    });
  }, { threshold: 0.2 });

  function split(el) {
    var text = el.textContent;
    el.dataset.hl = "1";
    el.setAttribute("aria-label", text);
    el.textContent = "";
    var i = 0;
    text.split(" ").forEach(function (word, wi, all) {
      var w = document.createElement("span");
      w.className = "hl-w";
      w.setAttribute("aria-hidden", "true");
      for (var k = 0; k < word.length; k++) {
        var c = document.createElement("span");
        c.className = "hl-c";
        c.style.setProperty("--i", i++);
        c.textContent = word[k];
        w.appendChild(c);
      }
      el.appendChild(w);
      if (wi < all.length - 1) {
        el.appendChild(document.createTextNode(" "));
        i++;
      }
    });
    if (!el.classList.contains("role")) io.observe(el);
  }

  function scan() {
    var list = document.querySelectorAll("h1.h1:not([data-hl]), .hero-h1 .hh-a:not([data-hl]), .hero-h1 .hh-b:not([data-hl]), h2.h1:not([data-hl]), #work-bento h3.title:not([data-hl]), #work-bento .meta .role:not([data-hl]), #experience > .h1:not([data-hl]), #education > .h1:not([data-hl]), #further > .h1:not([data-hl]), #contact > .h1:not([data-hl])");
    for (var i = 0; i < list.length; i++) split(list[i]);
    var seen = document.querySelectorAll('[data-hl]:not(.hl-in):not(.role)');
    for (var j = 0; j < seen.length; j++) io.observe(seen[j]);
  }

  var t;
  new MutationObserver(function () {
    if (t) return;
    t = requestAnimationFrame(function () { t = 0; scan(); });
  }).observe(document.body, { childList: true, subtree: true });
  scan();
  setInterval(function () {
    var q = document.querySelectorAll("[data-hl]:not(.hl-in)");
    for (var i = 0; i < q.length; i++) {
      var r = q[i].getBoundingClientRect();
      if (r.height && r.top < innerHeight * (q[i].classList.contains("role") ? 0.7 : 0.92) && r.bottom > 0) q[i].classList.add("hl-in");
    }
  }, 250);
})();
