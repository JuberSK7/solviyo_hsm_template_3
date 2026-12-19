/* ===== CONFIG: change these ===== */
const WHATSAPP_NUMBER = "919999999999"; // country code + number, no + or spaces
const CLINIC_NAME = "SolviyoCare Hospital, Pune";
/* ================================ */

const wa = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const hello = `Hello ${CLINIC_NAME}, I would like to book a consultation.`;
document.getElementById("fab").href = wa(hello);
const wd = document.getElementById("waDirect");
if (wd) {
  wd.href = wa(hello);
  wd.target = "_blank";
}
document.getElementById("yr").textContent = new Date().getFullYear();

/* Preloader: show logo, then reveal home */
const loader = document.getElementById("loader");
const hideLoader = () => {
  loader.classList.add("done");
  document.body.classList.remove("loading");
  setTimeout(() => loader.remove(), 800);
};
let seen = false;
try {
  seen = sessionStorage.getItem("seen") === "1";
  sessionStorage.setItem("seen", "1");
} catch (e) {}
if (seen) {
  loader.remove();
  document.body.classList.remove("loading");
} else {
  window.addEventListener("load", () => setTimeout(hideLoader, 2200));
  setTimeout(hideLoader, 5000);
}

/* Header on scroll */
const hdr = document.getElementById("hdr");
const onScroll = () => hdr.classList.toggle("solid", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Mobile menu */
const menu = document.getElementById("menu"),
  nav = document.getElementById("nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
});
nav
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open")),
  );

/* Scroll reveal + counters */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const count = (el) => {
  const n = +el.dataset.n,
    s = el.dataset.s || "",
    t0 = performance.now(),
    d = 1400;
  const tick = (t) => {
    const p = Math.min((t - t0) / d, 1);
    el.textContent =
      Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString() + s;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const co = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        count(e.target);
        co.unobserve(e.target);
      }
    });
  },
  { threshold: 0.6 },
);
document.querySelectorAll("[data-n]").forEach((el) => co.observe(el));

/* Booking form -> WhatsApp */
const form = document.getElementById("bookForm"),
  err = document.getElementById("err");
if (form)
  document.getElementById("date").min = new Date().toISOString().split("T")[0];
if (form)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (id) => document.getElementById(id).value.trim();
    const name = v("name"),
      phone = v("phone");
    if (name.length < 2) {
      err.textContent = "Enter your full name.";
      return;
    }
    if (!/^[+]?\d{10,13}$/.test(phone.replace(/[\s-]/g, ""))) {
      err.textContent = "Enter a valid phone number with 10 digits.";
      return;
    }
    err.textContent = "";
    const lines = [
      `*New appointment request*`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      v("age") && `Age: ${v("age")}`,
      v("date") && `Preferred date: ${v("date")}`,
      `Concern: ${v("concern")}`,
      v("msg") && `Message: ${v("msg")}`,
    ].filter(Boolean);
    window.open(wa(lines.join("\n")), "_blank", "noopener");
  });
