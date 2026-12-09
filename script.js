const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const service = formData.get("service") || "Not specified";
  const message = formData.get("message").trim();

  // Demo behaviour: no message is sent until a backend or email service is connected.
  formStatus.textContent =
    `Thanks, ${name}. Your enquiry has been checked in this demo. Connect a backend or email service to receive submissions.`;
  formStatus.style.color = "#276b43";

  console.log("Demo enquiry:", { name, email, service, message });
  contactForm.reset();
});
