// Rakib Al Hasan — portfolio interactions
(function () {
  "use strict";
  var root = document.documentElement;

  // Theme (saved preference, default dark)
  try {
    var saved = localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) {}
  document.getElementById("themeToggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
  });

  // Mobile menu
  var toggle = document.getElementById("menuToggle");
  var links = document.getElementById("navLinks");
  function closeMenu() {
    links.classList.remove("open");
    toggle.textContent = "☰";
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function (ev) {
    ev.stopPropagation();
    var open = links.classList.toggle("open");
    toggle.textContent = open ? "✕" : "☰";
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (ev) {
    if (ev.target.closest("a")) closeMenu();
  });
  document.addEventListener("click", function (ev) {
    if (links.classList.contains("open") && !ev.target.closest(".navbar")) closeMenu();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closeMenu();
  });

  // Active nav link on scroll
  var navAnchors = Array.prototype.slice.call(links.querySelectorAll("a"));
  var sections = navAnchors.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navAnchors.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }

  // Projects (real projects, real repository links)
  var githubIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
  function icon(path) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + "</svg>";
  }
  var projects = [
    { name: "FarmCare", cat: "Farm Management", accent: "#22c55e",
      desc: "Professional cattle & goat farm management app — animals, breeding, health, vaccination, feed, milk, finance, audit log and offline backup, in Bangla and English.",
      tags: ["Flutter", "GetX", "Drift / SQLite"], repo: "https://github.com/0xrakib99/farmcare",
      svg: icon('<path d="M12 21c-4 0-7-3-7-7 0-5 4-9 7-11 3 2 7 6 7 11 0 4-3 7-7 7Z"/><path d="M12 21V11"/>') },
    { name: "Dukaner Hisab", cat: "Business", accent: "#f97316",
      desc: "Shop accounting app for everyday business — sales, dues and daily hisab kept simple for small shops.",
      tags: ["Flutter", "Dart"], repo: "https://github.com/0xrakib99/Dukaner-Hisab",
      svg: icon('<path d="M4 7h16l-1.5 12h-13L4 7Z"/><path d="M8 7a4 4 0 0 1 8 0"/>') },
    { name: "EduNest", cat: "Education", accent: "#38bdf8",
      desc: "Student learning application with lessons, quizzes, progress tracking and profile.",
      tags: ["Flutter", "GetX", "Firebase"], repo: "https://github.com/0xrakib99/Flutter-Edunest-App",
      svg: icon('<path d="M4 19V6a2 2 0 0 1 2-2h13v13H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13"/>') },
    { name: "Smart Alarm", cat: "Productivity", accent: "#8b5cf6",
      desc: "Smart alarm app with reliable reminders and a clean, easy-to-use interface.",
      tags: ["Flutter", "Dart"], repo: "https://github.com/0xrakib99/Smart-Alarm-App-",
      svg: icon('<circle cx="12" cy="13" r="7"/><path d="M12 9v4l3 2M5 3 2.5 5.5M19 3l2.5 2.5"/>') },
    { name: "FlashCard", cat: "Learning", accent: "#ec4899",
      desc: "Flash card learning app for memorising topics quickly with simple, focused cards.",
      tags: ["Flutter", "Dart"], repo: "https://github.com/0xrakib99/Flutter-Flash-card-App",
      svg: icon('<rect x="3" y="6" width="14" height="13" rx="2"/><path d="M7 6V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>') },
    { name: "Birthday App", cat: "Lifestyle", accent: "#eab308",
      desc: "Birthday reminder app with events, notifications, and a simple user-friendly interface.",
      tags: ["Flutter", "GetX", "Dart"], repo: "https://github.com/0xrakib99/Flutter-Birthday-App",
      svg: icon('<path d="M4 21h16M5 21v-6h14v6M5 15c2 1.5 4-1.5 7 0s5-1.5 7 0M12 11V8M12 5.5a1.5 1.5 0 1 0 0-.01"/>') },
    { name: "HabitLoop", cat: "Habit Tracking", accent: "#14b8a6",
      desc: "Offline-first habit & task tracker — daily habits, streaks, calendar, stats, reminders and backup. No account needed.",
      tags: ["Flutter", "Dart", "SQLite"], repo: "https://github.com/0xrakib99/habit-loop",
      svg: icon('<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/><path d="m9 12 2 2 4-4"/>') },
    { name: "Snake Game", cat: "Game", accent: "#84cc16",
      desc: "Classic snake arcade game — simple, fun and built for quick play sessions.",
      tags: ["Arcade", "Classic"], repo: "https://github.com/0xrakib99/snake-game-",
      svg: icon('<path d="M4 18c5 0 5-6 10-6h3"/><circle cx="19" cy="10" r="2.4"/><path d="M4 18v2"/>') }
  ];
  var grid = document.getElementById("projectsGrid");
  grid.innerHTML = projects.map(function (p, i) {
    var num = ("0" + (i + 1)).slice(-2);
    var tags = p.tags.map(function (t) { return "<li>" + t + "</li>"; }).join("");
    return '<article class="project-card" style="--accent:' + p.accent + '">' +
      '<div class="project-top"><span class="project-icon">' + p.svg + '</span><span class="project-num">' + num + "</span></div>" +
      '<span class="project-cat">' + p.cat + "</span>" +
      "<h3>" + p.name + "</h3><p>" + p.desc + "</p>" +
      '<ul class="tags">' + tags + "</ul>" +
      '<a class="repo-link" href="' + p.repo + '" target="_blank" rel="noopener">' + githubIcon + "GitHub Repository</a>" +
      "</article>";
  }).join("");

  // Contact form: copy message (no backend, nothing is sent)
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var data = new FormData(form);
    var text = "Hi Rakib, I'm " + data.get("name") + ".\n\n" + data.get("message");
    function done() { note.textContent = "Copied! Now paste it to me on GitHub (github.com/0xrakib99)."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { note.textContent = text; });
    } else {
      note.textContent = text;
    }
  });

  // Photo lightbox: tap hero / navbar photo to view full image
  var lightbox = document.getElementById("photoLightbox");
  var photoOpen = document.getElementById("photoOpen");
  var photoClose = document.getElementById("photoClose");
  var lastFocus = null;
  function openPhoto() {
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    requestAnimationFrame(function () { lightbox.classList.add("open"); });
    photoClose.focus();
  }
  function closePhoto() {
    lightbox.classList.remove("open");
    document.body.classList.remove("lightbox-open");
    setTimeout(function () { lightbox.hidden = true; }, 300);
    if (lastFocus) lastFocus.focus();
  }
  if (photoOpen) photoOpen.addEventListener("click", openPhoto);
  var brandPhoto = document.querySelector(".brand-photo");
  if (brandPhoto) {
    brandPhoto.setAttribute("tabindex", "0");
    brandPhoto.setAttribute("role", "button");
    brandPhoto.setAttribute("aria-label", "View full photo of Rakib Al Hasan");
    brandPhoto.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); openPhoto(); });
    brandPhoto.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openPhoto(); }
    });
  }
  photoClose.addEventListener("click", closePhoto);
  lightbox.addEventListener("click", function (ev) {
    if (ev.target === lightbox) closePhoto();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !lightbox.hidden) closePhoto();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
