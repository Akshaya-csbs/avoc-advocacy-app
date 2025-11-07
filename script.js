// Smooth scroll for "Learn More"
document.getElementById('learnMore').addEventListener('click', () => {
  document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
});

// Simple contact form feedback
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('✅ Thank you for reaching out! Our team will contact you soon.');
  e.target.reset();
});
