// Smooth Scroll for anchor links (if used)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault(); // prevent actual form submission
      alert("Thanks for your interest! We'll contact you soon.");
      form.reset(); // Optional: clear form fields after alert
    });
  }
});
// Auto-update footer year
const yearSpan = document.querySelector('#currentYear');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

function Submit() {
  alert("Thanks for your interest! We'll contact you soon.");
}

