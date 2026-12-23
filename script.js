const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#site-links");

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !expanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
  }
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#form-message");
  const formData = new FormData(event.currentTarget);
  const subject = `Interior design enquiry — ${formData.get("type")}`;
  const body = [
    "Hello Ezy Interior,",
    "",
    "I would like to discuss an interior design project.",
    "",
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Project type: ${formData.get("type")}`,
    `Project details: ${formData.get("message") || "Not provided"}`,
  ].join("\r\n");
  const emailLink = document.createElement("a");
  emailLink.href = `mailto:ezyinterior@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.body.append(emailLink);
  emailLink.click();
  emailLink.remove();
  message.textContent = "Your email app should open with the enquiry addressed to ezyinterior@gmail.com. Review it and press Send. If it does not open, email us directly at ezyinterior@gmail.com.";
  message.classList.add("visible");
});
