// Add the family's WhatsApp number below, with country code and digits only.
const CONFIG = { hostWhatsApp: "" };

const openButton = document.getElementById("openInvitation");
openButton?.addEventListener("click", () => {
  document.body.classList.add("invitation-open");
  document.getElementById("couple")?.scrollIntoView({behavior:"smooth"});
});

const languageToggle = document.getElementById("languageToggle");
let currentLanguage = "en";
languageToggle?.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "kn" : "en";
  document.documentElement.lang = currentLanguage === "kn" ? "kn" : "en";
  document.querySelectorAll("[data-en][data-kn]").forEach(el => {
    el.textContent = el.dataset[currentLanguage];
  });
  languageToggle.textContent = currentLanguage === "en" ? "ಕನ್ನಡ" : "English";
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => backTop?.classList.toggle("show", window.scrollY > 500), {passive:true});
backTop?.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

document.getElementById("rsvpForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const count = document.getElementById("guestCount").value;
  const attendance = document.getElementById("attendance").value;
  if (!name) return;
  if (!CONFIG.hostWhatsApp) {
    alert("RSVP is not activated yet. The family needs to add its WhatsApp number in script.js.");
    return;
  }
  const message = `Wedding RSVP — Vijay Kumar & Pragathi\nName: ${name}\nGuests: ${count}\nResponse: ${attendance}`;
  window.open(`https://wa.me/${CONFIG.hostWhatsApp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
