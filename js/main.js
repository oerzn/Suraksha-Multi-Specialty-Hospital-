/* =========================================================
   Suraksha Multispeciality Hospital — site script
   ---------------------------------------------------------
   EDIT HOSPITAL DETAILS HERE — they update across the whole site.
   ========================================================= */
const SITE = {
  // Numbers from the hospital's posters (first one is the main contact number)
  phones: ["8957584893", "8953853337", "8738843337", "8924911841"],
  // Number used for WhatsApp booking (must be a WhatsApp-enabled number)
  whatsapp: "918953853337",
  opdHours: {
    en: "Mon – Sat · 9:00 AM – 5:00 PM",
    hi: "सोम – शनि · सुबह 9:00 – शाम 5:00",
  },
  facebook: "https://www.facebook.com/p/Suraksha-Multispeciality-Hospital-Lucknow-61576435298952/",
};

/* Doctor cards (shared by the English and Hindi pages).
   Fill in English and Hindi text for each doctor. "photo" is optional,
   e.g. "assets/doctors/dr-sharma.jpg" — initials are shown when empty.
   "role" (optional) is a speciality line shown under the name.
   "dept" must match a department in the appointment form (English). */
const DOCTORS = [
  {
    name: { en: "Tanu Pandey", hi: "तनु पांडेय" },
    qual: { en: "MBBS, MS (Obs & Gynae)", hi: "MBBS, MS (स्त्री एवं प्रसूति रोग)" },
    role: { en: "Laparoscopy & Infertility Specialist", hi: "लेप्रोस्कोपी एवं इनफ़र्टिलिटी (निःसंतानता) विशेषज्ञ" },
    dept: "Gynaecology", deptLabel: { en: "Gynaecology", hi: "स्त्री रोग" }, photo: "",
  },
  { name: { en: "Doctor Name", hi: "डॉक्टर का नाम" }, qual: { en: "MBBS, MD — General Medicine", hi: "MBBS, MD — जनरल मेडिसिन" }, dept: "General Medicine", deptLabel: { en: "General Medicine", hi: "जनरल मेडिसिन" }, photo: "" },
  { name: { en: "Doctor Name", hi: "डॉक्टर का नाम" }, qual: { en: "MBBS, MS — Orthopaedics", hi: "MBBS, MS — हड्डी रोग" }, dept: "Orthopaedics", deptLabel: { en: "Orthopaedics", hi: "हड्डी रोग" }, photo: "" },
  { name: { en: "Doctor Name", hi: "डॉक्टर का नाम" }, qual: { en: "MBBS, MD — Paediatrics", hi: "MBBS, MD — शिशु एवं बाल रोग" }, dept: "Paediatrics", deptLabel: { en: "Paediatrics", hi: "बाल रोग" }, photo: "" },
];

/* Text used by the script, per language */
const LANG = document.documentElement.lang === "hi" ? "hi" : "en";
const T = {
  en: {
    waHello: "Hello Suraksha Hospital, I would like some information.",
    dr: "Dr. ",
    book: "Book consultation",
    pkgMsg: (p) => `I would like to book the "${p}" package.`,
    err: "Please fill all required fields (mobile number must be 10 digits).",
    ok: "Opening WhatsApp… our team will confirm your appointment shortly.",
    waTitle: "*Appointment Request — Suraksha Hospital*",
    name: "Name", mobile: "Mobile", dept: "Department", date: "Preferred date", message: "Message",
    locale: "en-IN",
    openMenu: "Open menu", closeMenu: "Close menu",
  },
  hi: {
    waHello: "नमस्ते सुरक्षा हॉस्पिटल, मुझे कुछ जानकारी चाहिए।",
    dr: "डॉ. ",
    book: "परामर्श बुक करें",
    pkgMsg: (p) => `मैं "${p}" बुक करना चाहता/चाहती हूँ।`,
    err: "कृपया सभी ज़रूरी जानकारी भरें (मोबाइल नंबर 10 अंकों का होना चाहिए)।",
    ok: "WhatsApp खुल रहा है… हमारी टीम जल्द ही आपका अपॉइंटमेंट पक्का करेगी।",
    waTitle: "*अपॉइंटमेंट अनुरोध — सुरक्षा हॉस्पिटल*",
    name: "नाम", mobile: "मोबाइल", dept: "विभाग", date: "पसंदीदा तारीख", message: "संदेश",
    locale: "hi-IN",
    openMenu: "मेनू खोलें", closeMenu: "मेनू बंद करें",
  },
}[LANG];

/* ========================================================= */

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const fmt = (n) => `+91 ${n.slice(0, 5)} ${n.slice(5)}`;

/* ---- Fill contact details ---- */
const primary = SITE.phones[0];
$$("[data-tel]").forEach((a) => (a.href = `tel:+91${primary}`));
$$("[data-phone]").forEach((el) => (el.textContent = fmt(primary)));
$$("[data-phones]").forEach((el) => {
  el.innerHTML = SITE.phones.map((p) => `<a href="tel:+91${p}">${fmt(p)}</a>`).join("<br>");
});
$$("[data-opd]").forEach((el) => (el.textContent = SITE.opdHours[LANG]));
$$("[data-whatsapp]").forEach((a) => {
  a.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(T.waHello)}`;
  a.target = "_blank"; a.rel = "noopener";
});
$$("[data-facebook]").forEach((a) => { a.href = SITE.facebook; a.target = "_blank"; a.rel = "noopener"; });
$("#year").textContent = new Date().getFullYear();

/* ---- Doctors ---- */
const initials = (name) => name.replace(/^Dr\.?\s*/i, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const BASE = LANG === "hi" ? "../" : ""; // Hindi page lives in /hi/
const src = (p) => (/^(https?:|\/)/.test(p) ? p : BASE + p);
const docName = (d) => { const n = d.name[LANG] || d.name.en; return /^(dr|डॉ)/i.test(n) ? n : T.dr + n; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
$("#doctorGrid").innerHTML = DOCTORS.map((d) => `
  <article class="doc reveal">
    <div class="doc__photo">
      ${d.photo ? `<img src="${esc(src(d.photo))}" alt="${esc(docName(d))}" loading="lazy">` : `<span class="doc__initials">${esc(initials(d.name.en))}</span>`}
      <span class="doc__dept">${esc(d.deptLabel[LANG])}</span>
    </div>
    <div class="doc__body">
      <h3>${esc(docName(d))}</h3>
      ${d.role ? `<p class="doc__role">${esc(d.role[LANG])}</p>` : ""}
      <p class="doc__qual">${esc(d.qual[LANG])}</p>
      <a href="#appointment" class="doc__book" data-dept="${esc(d.dept)}">${T.book} <svg class="ic"><use href="#i-arrow"/></svg></a>
    </div>
  </article>`).join("");

/* ---- Header shadow on scroll ---- */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---- Mobile menu ---- */
const nav = $("#nav"), menuBtn = $("#menuBtn");
const backdrop = document.createElement("div");
backdrop.className = "nav-backdrop";
document.body.appendChild(backdrop);
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  backdrop.classList.toggle("is-open", open);
  menuBtn.classList.toggle("is-open", open);
  header.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? T.closeMenu : T.openMenu);
  $("use", menuBtn).setAttribute("href", open ? "#i-close" : "#i-menu");
  document.body.style.overflow = open ? "hidden" : "";
};
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
backdrop.addEventListener("click", () => setMenu(false));
$$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

/* ---- Active nav link ---- */
const navLinks = $$('.nav a[href^="#"]:not(.btn)');
const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
const activeObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => activeObs.observe(s));

/* ---- Reveal on scroll ---- */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 6) * 70}ms`;
    el.classList.add("is-visible");
    revealObs.unobserve(el);
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el) => revealObs.observe(el));

/* ---- Counters ---- */
const countObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    countObs.unobserve(el);
  });
}, { threshold: 0.6 });
$$("[data-count]").forEach((el) => countObs.observe(el));

/* ---- Appointment form ---- */
const form = $("#apptForm"), msg = $("#formMsg"), dept = $("#deptSelect"), dateInput = $("#dateInput");
const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
dateInput.min = today.toISOString().split("T")[0];

// Pre-select department from package / doctor buttons
document.addEventListener("click", (e) => {
  const pkg = e.target.closest("[data-package]");
  const doc = e.target.closest("[data-dept]");
  if (pkg) {
    dept.value = "Health Checkup Package";
    form.message.value = T.pkgMsg(pkg.dataset.package);
  } else if (doc) {
    const match = [...dept.options].find((o) => o.value.toLowerCase().includes(doc.dataset.dept.toLowerCase()));
    if (match) dept.value = match.value;
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  msg.className = "form-msg"; msg.textContent = "";
  let ok = true;
  $$("[required]", form).forEach((f) => {
    const valid = f.checkValidity() && f.value.trim() !== "";
    f.closest(".field").classList.toggle("is-invalid", !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    msg.classList.add("is-error");
    msg.textContent = T.err;
    return;
  }
  const d = Object.fromEntries(new FormData(form));
  const date = new Date(d.date).toLocaleDateString(T.locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const text = [
    T.waTitle,
    `${T.name}: ${d.name}`,
    `${T.mobile}: ${d.phone}`,
    `${T.dept}: ${dept.selectedOptions[0].text}`,
    `${T.date}: ${date}`,
    d.message ? `${T.message}: ${d.message}` : "",
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  msg.classList.add("is-ok");
  msg.textContent = T.ok;
  form.reset();
});
$$("input, select", form).forEach((f) => f.addEventListener("input", () => f.closest(".field").classList.remove("is-invalid")));
