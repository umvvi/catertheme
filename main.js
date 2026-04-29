// =============================================
// CaterTheme – main.js
// Gedeelde JavaScript voor alle pagina's
// =============================================

// ---- HAMBURGER MENU (mobiel) ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
  });

  // Sluit menu als je ergens anders klikt
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.textContent = '☰';
    }
  });
}

// ---- OFFERTE FORMULIER ----
const form = document.getElementById('offerte-form');
const successMsg = document.getElementById('form-success');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simpele validatie
    const required = form.querySelectorAll('[required]');
    let isValid = true;

    required.forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = '#e74c3c';
        isValid = false;
      }
    });

    if (!isValid) {
      alert('Vul alle verplichte velden (*) in.');
      return;
    }

    // Simuleer verzenden (in echte situatie: fetch naar backend)
    form.style.display = 'none';
    if (successMsg) {
      successMsg.style.display = 'block';
    }
  });
}

// ---- FAQ ACCORDION ----
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  if (question) {
    question.addEventListener('click', () => {
      // Sluit andere items
      faqItems.forEach(other => {
        if (other !== item) other.classList.remove('open');
      });
      item.classList.toggle('open');
    });
  }
});

// ---- SCROLL ANIMATIE (simpel) ----
// Elementen die in beeld komen krijgen de klasse 'visible'
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.dienst-card, .review-card, .waarde-card, .dienst-block, .prijs-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  observer.observe(el);
});
