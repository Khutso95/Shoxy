const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const desktop = window.matchMedia("(min-width: 880px)");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-open", open);
  if (open) {
    nav.removeAttribute("inert");
  } else if (!desktop.matches) {
    nav.setAttribute("inert", "");
  }
}

function syncNav() {
  if (desktop.matches) {
    nav.removeAttribute("inert");
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  } else if (navToggle.getAttribute("aria-expanded") !== "true") {
    nav.setAttribute("inert", "");
  }
}

navToggle.addEventListener("click", () => {
  setMenu(navToggle.getAttribute("aria-expanded") !== "true");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (!desktop.matches) setMenu(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    navToggle.focus();
  }
});

desktop.addEventListener("change", syncNav);
syncNav();

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#service");
    select.value = link.getAttribute("data-service");
  });
});

const dialog = document.querySelector("#poster-dialog");
document.querySelector("#open-poster").addEventListener("click", () => {
  dialog.showModal();
});
document.querySelector("#close-poster").addEventListener("click", () => {
  dialog.close();
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const form = document.querySelector("#enquiry");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const service = String(data.get("service") || "").trim();
  const message = String(data.get("message") || "").trim();
  const lines = [
    `Hello Shoxy's, my name is ${name}.`,
    `I would like to ask about ${service}.`,
  ];
  if (message) lines.push(message);
  if (phone) lines.push(`Please reach me on ${phone}.`);
  const url = `https://wa.me/27780225159?text=${encodeURIComponent(lines.join(" "))}`;

  status.replaceChildren();
  status.append("Your message is ready. ");
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open WhatsApp chat with 078 022 5159";
  status.append(link, ".");
  window.open(url, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
