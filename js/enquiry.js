/* Static-site enquiry: prepare a user-reviewed WhatsApp draft. No form data is sent in a URL on our site. */
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const fields = [
      ["Name", "name"], ["Email", "email"], ["Mobile", "mobile"],
      ["Company", "company"], ["City", "city"], ["Requirement", "requirement"]
    ];
    const lines = ["Hello KUKU Cosmetics, I would like to enquire about cosmetic manufacturing."];
    for (const [label, key] of fields) {
      const value = String(values.get(key) || "").trim();
      if (value) lines.push(label + ": " + value);
    }
    const url = "https://wa.me/918866915181?text=" + encodeURIComponent(lines.join("\n"));
    window.location.assign(url);
  });
});
