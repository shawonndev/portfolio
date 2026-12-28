// ===== Edit these =====
const VIDEO_ID = ""; // YouTube video ID, e.g. the part after "youtu.be/"
const BUGS = [1, 2, 3, 4, 5].map((n) => ({
  name: `bug_0${n}.log`,
  broke: "[What broke]",
  cause: "[Why it happened]",
  fix: "[How you fixed it]",
}));
// ======================

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#year").textContent = new Date().getFullYear();

// Hide images that haven't been added yet, so the drawn placeholder shows
$$("img[data-optional]").forEach((img) => {
  const drop = () => img.remove();
  if (img.complete && !img.naturalWidth) drop();
  else img.addEventListener("error", drop);
});

// Mobile menu
const burger = $("#burger");
const menu = $("#menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

// Scroll progress and active nav link
const links = [...$$("#menu a")];
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (max ? (scrollY / max) * 100 : 0) + "%";
  let current = "";
  links.forEach((a) => {
    if ($(a.hash).getBoundingClientRect().top < innerHeight * 0.4) current = a.hash;
  });
  if (max && scrollY >= max - 2) current = links[links.length - 1].hash;
  links.forEach((a) => a.classList.toggle("active", a.hash === current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Fade sections in as they appear
if ("IntersectionObserver" in window && !calm) {
  document.documentElement.classList.add("js");
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        seen.unobserve(en.target);
      }
    });
  }, { rootMargin: "0px 0px -60px 0px" });
  $$(".reveal").forEach((s) => seen.observe(s));
}

// Typing effect in the hero
if (!calm) {
  const words = ["Backend Developer", "API Builder", "Database Schema Designer"];
  const el = $("#typed");
  let word = 0, length = words[0].length, step = -1;
  (function tick() {
    length += step;
    el.textContent = words[word].slice(0, length);
    let wait = step > 0 ? 80 : 40;
    if (length === words[word].length) { step = -1; wait = 1800; }
    if (length === 0) { step = 1; word = (word + 1) % words.length; wait = 300; }
    setTimeout(tick, wait);
  })();
}

// Bug Diary
const list = $("#bugList");
const out = $("#bugOut");
function showBug(i) {
  const bug = BUGS[i];
  out.textContent = "";
  [["$ cat", bug.name], ["BROKE", bug.broke], ["CAUSE", bug.cause], ["FIX", bug.fix]].forEach(([k, v]) => {
    const label = document.createElement("b");
    label.textContent = k;
    out.append(label, "  " + v + "\n\n");
  });
  [...list.children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
}
BUGS.forEach((bug, i) => {
  const b = document.createElement("button");
  b.textContent = "> " + bug.name;
  b.addEventListener("click", () => showBug(i));
  list.append(b);
});
showBug(0);

// Video resume
if (VIDEO_ID) {
  const frame = document.createElement("iframe");
  frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(VIDEO_ID);
  frame.title = "Shawon's video resume";
  frame.allow = "encrypted-media; picture-in-picture; fullscreen";
  $("#videoBox").replaceChildren(frame);
}

// Small messages
let timer;
function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove("show"), 2200);
}
$$("[data-soon]").forEach((b) => b.addEventListener("click", () => toast(b.dataset.soon + " is coming soon")));
$("#copyMail").addEventListener("click", () => {
  const mail = "flameriser78@gmail.com";
  if (!navigator.clipboard) return toast(mail);
  navigator.clipboard.writeText(mail).then(() => toast("Email copied"), () => toast(mail));
});
