(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Skills: fill the bar and count the number up once, when it scrolls into view */
  var skills = document.querySelectorAll(".skills li");

  function countUp(el, target) {
    if (reduce) { el.textContent = target + "%"; return; }
    var start = null, duration = 1200;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased) + "%";
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    skills.forEach(function (li) {
      li.querySelector(".pct").textContent = reduce ? li.dataset.level + "%" : "0%";
    });
    var skillObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var li = entry.target;
        li.classList.add("in");
        countUp(li.querySelector(".pct"), parseInt(li.dataset.level, 10));
        skillObserver.unobserve(li);
      });
    }, { threshold: 0.6 });
    skills.forEach(function (li, i) {
      li.style.transitionDelay = (i * 80) + "ms";
      skillObserver.observe(li);
    });
  } else {
    skills.forEach(function (li) { li.classList.add("in"); });
  }

  /* Navigation: underline the link for the section currently in view */
  var links = document.querySelectorAll("nav a");
  var sections = Array.prototype.map.call(links, function (a) {
    return document.querySelector(a.getAttribute("href"));
  });

  if ("IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + entry.target.id;
          if (on) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) navObserver.observe(s); });
  }
})();
