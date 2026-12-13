const intro = document.getElementById('intro');
const doorButton = document.getElementById('openIntro');
const skipButton = document.getElementById('skipIntro');
const blessingText = document.getElementById('blessingText');
const scrollButton = document.getElementById('scrollFromBlessing');
let doorOpened = false;
let invitationEntered = false;

function createPetals(count = 54) {
  const layer = document.getElementById('introPetals');
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const petal = document.createElement('i');
    petal.className = 'intro-petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--dur', `${3.8 + Math.random() * 3.2}s`);
    petal.style.setProperty('--drift', `${-100 + Math.random() * 200}px`);
    petal.style.animationDelay = `${Math.random() * .7}s`;
    layer.appendChild(petal);
    window.setTimeout(() => petal.remove(), 7600);
  }
}

function revealGanapathi() {
  if (doorOpened) return;
  doorOpened = true;
  intro.classList.add('door-opening');
  createPetals(32);
  window.setTimeout(() => {
    intro.classList.add('ganesha-revealed');
    window.setTimeout(() => {
      blessingText.classList.add('show');
      window.setTimeout(() => scrollButton.classList.add('show'), 2600);
    }, 650);
  }, 1050);
}

function enterInvitation() {
  if (invitationEntered) return;
  invitationEntered = true;
  createPetals(76);
  intro.classList.add('hidden');
  window.setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('couple').scrollIntoView({ behavior: 'smooth' });
  }, 950);
}

doorButton.addEventListener('click', revealGanapathi);
scrollButton.addEventListener('click', enterInvitation);

// Once the shloka and scroll cue are visible, a natural wheel or swipe also enters the invitation.
let touchStartY = null;
window.addEventListener('wheel', (event) => {
  if (intro.classList.contains('ganesha-revealed') && scrollButton.classList.contains('show') && event.deltaY > 12) {
    enterInvitation();
  }
}, { passive: true });
window.addEventListener('touchstart', (event) => {
  touchStartY = event.touches[0]?.clientY ?? null;
}, { passive: true });
window.addEventListener('touchend', (event) => {
  if (touchStartY === null) return;
  const touchEndY = event.changedTouches[0]?.clientY ?? touchStartY;
  if (intro.classList.contains('ganesha-revealed') && scrollButton.classList.contains('show') && touchStartY - touchEndY > 35) {
    enterInvitation();
  }
  touchStartY = null;
}, { passive: true });
skipButton.addEventListener('click', enterInvitation);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, [data-reveal]').forEach(el => observer.observe(el));

const rsvp = document.getElementById('rsvpButton');
const hostNumber = ''; // Add host WhatsApp number with country code, digits only, e.g. 91XXXXXXXXXX
rsvp.addEventListener('click', (event) => {
  if (!hostNumber) {
    event.preventDefault();
    alert('RSVP WhatsApp number is not configured yet. The family contact number will be added before publishing the final invitation.');
    return;
  }
  const message = encodeURIComponent('Namaskara! I would like to RSVP for the wedding of Vijay Kumar D R and Pragathi.');
  rsvp.href = `https://wa.me/${hostNumber}?text=${message}`;
});

document.getElementById('langToggle').addEventListener('click', () => {
  alert('ಕನ್ನಡ ಆಶೀರ್ವಾದ ಮತ್ತು ಮಂತ್ರವನ್ನು ಆಹ್ವಾನದಲ್ಲಿ ಸೇರಿಸಲಾಗಿದೆ.');
});


// Calendar downloads. End times are practical placeholders; start times are confirmed.
const weddingEvents = {
  engagement: { title: 'Engagement - Vijay Kumar D R and Pragathi', start: '20261219T180000', end: '20261219T210000', place: 'Shankar Reddy Kalyana Mantapa, Lingasugur, Raichur, Karnataka, India' },
  morning: { title: 'Morning Ceremony - Vijay Kumar and Pragathi', start: '20261220T094500', end: '20261220T110000', place: "Anugraha Nilaya, Groom's Home, Lingasugur, Karnataka, India" },
  wedding: { title: 'Wedding Ceremony - Vijay Kumar D R and Pragathi', start: '20261220T120000', end: '20261220T140000', place: 'Shankar Reddy Kalyana Mantapa, Lingasugur, Raichur, Karnataka, India' }
};
function downloadCalendar(key) {
  const e = weddingEvents[key];
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Vijay Weds Pragathi//EN','BEGIN:VEVENT',`UID:${key}-vijay-pragathi-2026@invite`,`DTSTAMP:${stamp}`,`DTSTART:${e.start}`,`DTEND:${e.end}`,`SUMMARY:${e.title}`,`LOCATION:${e.place}`,'END:VEVENT','END:VCALENDAR'];
  const blob = new Blob([lines.join('\\r\\n')], {type:'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = `vijay-pragathi-${key}-2026.ics`; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}
document.querySelectorAll('.calendar-btn').forEach(b => b.addEventListener('click', () => downloadCalendar(b.dataset.event)));
document.getElementById('saveAll')?.addEventListener('click', () => { downloadCalendar('engagement'); setTimeout(() => downloadCalendar('morning'), 500); setTimeout(() => downloadCalendar('wedding'), 1000); });
