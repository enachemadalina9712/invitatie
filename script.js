const intro = document.getElementById('intro');
const envelope = document.querySelector('.envelope');
if (envelope && intro) {
  envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    setTimeout(() => intro.classList.add('hide'), 850);
  });
}

const weddingDate = new Date('2026-10-03T15:00:00+03:00').getTime();
function updateCountdown(){
  const now = Date.now();
  const distance = Math.max(0, weddingDate - now);
  const days = Math.floor(distance / (1000*60*60*24));
  const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
  const minutes = Math.floor((distance % (1000*60*60))/(1000*60));
  const seconds = Math.floor((distance % (1000*60))/1000);
  const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  set('days', days); set('hours', hours); set('minutes', minutes); set('seconds', seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Pentru centralizare automată în Google Sheets, pune aici URL-ul Web App din Google Apps Script.
// Până îl adaugi, formularul trimite răspunsul pe email prin FormSubmit.
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxfM95CqTVfJ1lMwmGbOSSFfs4opbEYxyVfQzoJ8R7EB31WZzS9N26oJGvIpOtgpWZH/exec';
const guestForm = document.getElementById('guestForm');
const formStatus = document.getElementById('formStatus');

if (guestForm) {
  guestForm.addEventListener('submit', async (event) => {
    if (!GOOGLE_SCRIPT_URL) return;
    event.preventDefault();
    formStatus.textContent = 'Se trimite răspunsul...';
    const data = Object.fromEntries(new FormData(guestForm).entries());
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      formStatus.textContent = 'Mulțumim! Răspunsul a fost trimis.';
      guestForm.reset();
    } catch (error) {
      formStatus.textContent = 'Nu s-a putut trimite automat. Vă rugăm să confirmați pe WhatsApp.';
    }
  });
}
