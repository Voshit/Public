const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('nav');
navToggle?.addEventListener('click', () => { const open = nav.classList.toggle('open'); navToggle.setAttribute('aria-expanded', open); });
document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => { nav.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); }));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#enquiry-form').addEventListener('submit', (event) => { event.preventDefault(); const note = document.querySelector('#form-note'); note.textContent = 'Thank you. Please contact the Raipur office to confirm your consultation; an online submission service has not yet been configured.'; note.classList.add('success'); });

