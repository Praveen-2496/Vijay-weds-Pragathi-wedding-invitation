
/* Vijay Weds Pragathi — invitation interactions */
(() => {
  'use strict';

  const byId = (id) => document.getElementById(id);

  const intro = byId('intro');
  const doorButton = byId('openIntro');
  const skipButton = byId('skipIntro');
  const blessingText = byId('blessingText');
  const scrollButton = byId('scrollFromBlessing');
  const hostNumber = '919035366542';

  let doorOpened = false;
  let invitationEntered = false;

  function createPetals(count = 32) {
    const layer = byId('introPetals');
    if (!layer) return;

    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement('i');
      petal.className = 'intro-petal';
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty('--dur', `${3.8 + Math.random() * 3.2}s`);
      petal.style.setProperty('--drift', `${-100 + Math.random() * 200}px`);
      petal.style.animationDelay = `${Math.random() * 0.7}s`;
      layer.appendChild(petal);
      window.setTimeout(() => petal.remove(), 7600);
    }
  }

  function enterInvitation() {
    if (invitationEntered) return;
    invitationEntered = true;
    createPetals(48);

    if (intro) {
      intro.classList.add('hidden');
      window.setTimeout(() => {
        intro.style.display = 'none';
        const coupleSection = byId('couple');
        if (coupleSection) {
          coupleSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 950);
    } else {
      const coupleSection = byId('couple');
      if (coupleSection) {
        coupleSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  function revealGanapathi() {
    if (doorOpened) return;
    doorOpened = true;

    if (!intro) {
      enterInvitation();
      return;
    }

    intro.classList.add('door-opening');
    createPetals(32);

    window.setTimeout(() => {
      intro.classList.add('ganesha-revealed');

      window.setTimeout(() => {
        if (blessingText) blessingText.classList.add('show');

        window.setTimeout(() => {
          if (scrollButton) scrollButton.classList.add('show');
        }, 2600);
      }, 650);
    }, 1050);
  }

  if (doorButton) {
    doorButton.addEventListener('click', revealGanapathi);
  }

  if (scrollButton) {
    scrollButton.addEventListener('click', enterInvitation);
  }

  if (skipButton) {
    skipButton.addEventListener('click', enterInvitation);
  }

  let touchStartY = null;

  window.addEventListener('wheel', (event) => {
    if (
      intro &&
      intro.classList.contains('ganesha-revealed') &&
      scrollButton &&
      scrollButton.classList.contains('show') &&
      event.deltaY > 12
    ) {
      enterInvitation();
    }
  }, { passive: true });

  window.addEventListener('touchstart', (event) => {
    touchStartY = event.touches.length
      ? event.touches[0].clientY
      : null;
  }, { passive: true });

  window.addEventListener('touchend', (event) => {
    if (touchStartY === null || !event.changedTouches.length) return;

    const touchEndY = event.changedTouches[0].clientY;

    if (
      intro &&
      intro.classList.contains('ganesha-revealed') &&
      scrollButton &&
      scrollButton.classList.contains('show') &&
      touchStartY - touchEndY > 35
    ) {
      enterInvitation();
    }

    touchStartY = null;
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document
      .querySelectorAll('.reveal, [data-reveal]')
      .forEach((element) => observer.observe(element));
  } else {
    document
      .querySelectorAll('.reveal, [data-reveal]')
      .forEach((element) => element.classList.add('visible'));
  }

  const rsvpButton = byId('rsvpButton');

  if (rsvpButton) {
    const message = encodeURIComponent(
      'Namaskara! I would like to RSVP for the wedding of Vijay Kumar D R and Pragathi.'
    );

    rsvpButton.href =
      `https://wa.me/${hostNumber}?text=${message}`;
  }

  const langToggle = byId('langToggle');

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      window.alert(
        'ಕನ್ನಡ ಆಶೀರ್ವಾದ ಮತ್ತು ಮಂತ್ರವನ್ನು ಆಹ್ವಾನದಲ್ಲಿ ಸೇರಿಸಲಾಗಿದೆ.'
      );
    });
  }

  const weddingEvents = {
    engagement: {
      title: 'Engagement - Vijay Kumar D R and Pragathi',
      start: '20261219T180000',
      end: '20261219T210000',
      place: 'Shankar Reddy Kalyana Mantapa, Lingasugur, Raichur, Karnataka, India'
    },
    morning: {
      title: 'Morning Ceremony - Vijay Kumar and Pragathi',
      start: '20261220T094500',
      end: '20261220T110000',
      place: "Anugraha Nilaya, Groom's Home, Lingasugur, Karnataka, India"
    },
    wedding: {
      title: 'Wedding Ceremony - Vijay Kumar D R and Pragathi',
      start: '20261220T120000',
      end: '20261220T140000',
      place: 'Shankar Reddy Kalyana Mantapa, Lingasugur, Raichur, Karnataka, India'
    }
  };

  function downloadCalendar(key) {
    const event = weddingEvents[key];
    if (!event) return;

    const stamp = new Date().toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '');

    const escapeIcs = (value) =>
      String(value)
        .replace(/\\/g, '\\\\')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,')
        .replace(/\n/g, '\\n');

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'CALSCALE:GREGORIAN',
      'PRODID:-//Vijay Weds Pragathi//EN',
      'BEGIN:VEVENT',
      `UID:${key}-vijay-pragathi-2026@invite`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Kolkata:${event.start}`,
      `DTEND;TZID=Asia/Kolkata:${event.end}`,
      `SUMMARY:${escapeIcs(event.title)}`,
      `LOCATION:${escapeIcs(event.place)}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ];

    const blob = new Blob(
      [lines.join('\r\n')],
      { type: 'text/calendar;charset=utf-8' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `vijay-pragathi-${key}-2026.ics`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.querySelectorAll('.calendar-btn').forEach((button) => {
    button.addEventListener('click', () => {
      downloadCalendar(button.dataset.event);
    });
  });

  const saveAllButton = byId('saveAll');

  if (saveAllButton) {
    saveAllButton.addEventListener('click', () => {
      downloadCalendar('engagement');
      window.setTimeout(() => downloadCalendar('morning'), 700);
      window.setTimeout(() => downloadCalendar('wedding'), 1400);
    });
  }
})();
