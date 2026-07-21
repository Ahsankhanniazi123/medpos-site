/* ===================================================================
   MedPOS marketing site — behaviour
   =================================================================== */

/* -------------------------------------------------------------------
   1) CONFIG — edit these three values with your real details.
      (The demo-form email address is set separately via your
       Web3Forms access key — see README.md and index.html.)
   ------------------------------------------------------------------- */
const CONFIG = {
  // WhatsApp / phone number in FULL international format, digits only.
  // Example for a Pakistani number 0300 1234567  ->  "923001234567"
  whatsapp: "923000000000",
  // The same number shown to visitors and used for tel: links.
  phoneDisplay: "0300 0000000",
  // Where "Email us" should go.
  email: "ahsanzaka101@gmail.com",
  // Pre-filled WhatsApp message.
  whatsappText: "Hi, I'd like a free demo of MedPOS for my pharmacy.",
};

/* -------------------------------------------------------------------
   2) Wire up contact links
   ------------------------------------------------------------------- */
(function wireContacts() {
  const waUrl = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappText)}`;
  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.href = waUrl;
    el.target = "_blank";
    el.rel = "noopener";
    if (el.textContent.trim() === "your number") el.textContent = CONFIG.phoneDisplay;
  });
  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("MedPOS demo enquiry")}`;
  });
})();

/* -------------------------------------------------------------------
   3) Nav: sticky shadow + mobile toggle
   ------------------------------------------------------------------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// Close the mobile menu after tapping a link
document.querySelectorAll(".nav-links a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

/* -------------------------------------------------------------------
   4) Footer year
   ------------------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* -------------------------------------------------------------------
   5) Demo form — validation + Web3Forms AJAX submit
   ------------------------------------------------------------------- */
const form = document.getElementById("demoForm");
const statusEl = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

function setStatus(type, msg) {
  statusEl.textContent = msg;
  statusEl.className = `form-status show ${type}`;
}

function clearStatus() {
  statusEl.className = "form-status";
  statusEl.textContent = "";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  clearStatus();

  // Basic required-field validation
  const required = form.querySelectorAll("[required]");
  let firstBad = null;
  required.forEach((f) => {
    const ok = f.value.trim() !== "";
    f.classList.toggle("invalid", !ok);
    if (!ok && !firstBad) firstBad = f;
  });
  if (firstBad) {
    firstBad.focus();
    setStatus("error", "Please fill in your name, pharmacy and phone number.");
    return;
  }

  const accessKey = form.querySelector('[name="access_key"]').value;
  if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
    setStatus("error", "This form isn't connected yet. Please contact us on WhatsApp for now.");
    return;
  }

  const original = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending…";

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    const data = await res.json();
    if (data.success) {
      form.reset();
      setStatus("success", "Thank you! We've received your request and will call you shortly.");
    } else {
      throw new Error(data.message || "Submission failed");
    }
  } catch (err) {
    setStatus(
      "error",
      "Sorry, something went wrong. Please try again, or reach us directly on WhatsApp."
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = original;
  }
});

// Clear the invalid highlight as the user types
form.querySelectorAll("[required]").forEach((f) =>
  f.addEventListener("input", () => f.classList.remove("invalid"))
);
