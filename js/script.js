const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thanks for your message, " + form.name.value + "! I'll get back to you soon.");
    form.reset();
  });
}
