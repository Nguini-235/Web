// Comportement menu mobile + formulaire (mailto)
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const year = document.getElementById('year');
  const form = document.getElementById('contactForm');
  const resetBtn = document.getElementById('resetBtn');
  const status = document.getElementById('formStatus');

  year.textContent = new Date().getFullYear();

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    if (mainNav.style.display === 'block') mainNav.style.display = '';
    else mainNav.style.display = 'block';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = '';
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      status.textContent = 'Veuillez remplir tous les champs.';
      status.style.color = '#b91c1c';
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      status.textContent = "Adresse e-mail invalide.";
      status.style.color = '#b91c1c';
      return;
    }

    const subject = encodeURIComponent(`Contact depuis site — ${name}`);
    const body = encodeURIComponent(`${message}\n\n--\n${name} <${email}>`);
    // Remplace contact@tondomaine.com par ton email réel
    window.location.href = `mailto:contact@tondomaine.com?subject=${subject}&body=${body}`;
    status.textContent = "Ouverture du client mail...";
    status.style.color = '#064e3b';
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    status.textContent = '';
  });
});