/**
 * Royal Wedding Invitation Website - Jigo & Seju (જીગો & સેજુ)
 * Interactive Controller:
 * 1. 3D Royal Envelope Unboxing & Seal Button
 * 2. Interactive Gold Scratch-To-Reveal Date Card
 * 3. Countdown, Audio, Lightbox, RSVP, Maps, Petals
 */

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitch();
  initEnvelopeUnboxing();
  initScratchCard();
  initCountdown();
  initAudioPlayer();
  initPetalsEffect();
  initGalleryLightbox();
  initVenueTabs();
  initRsvpAndWishes();
  initCalendarGenerator();
  initWhatsAppShare();
  initNavbarScroll();
  initMobileMenu();
});

/* ==========================================================================
   1. Royal Envelope & Opening Card Unboxing Animation
   ========================================================================== */
function initEnvelopeUnboxing() {
  const overlay = document.getElementById('envelope-overlay');
  const sealBtn = document.getElementById('envelope-seal-btn');
  const reopenBtns = document.querySelectorAll('.btn-reopen-envelope');

  if (!overlay || !sealBtn) return;

  function openCard() {
    overlay.classList.add('opening');

    // Trigger golden confetti burst
    triggerCelebrationConfetti(window.innerWidth / 2, window.innerHeight / 2);

    // Optional audio autoplay attempt on user interaction
    const musicBtn = document.getElementById('music-toggle-btn');
    if (musicBtn && !musicBtn.classList.contains('playing')) {
      musicBtn.click();
    }

    setTimeout(() => {
      overlay.classList.add('opened');
      document.body.style.overflow = '';
    }, 1400);
  }

  sealBtn.addEventListener('click', openCard);

  reopenBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      overlay.classList.remove('opened', 'opening');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

/* ==========================================================================
   2. Interactive Scratch-to-Reveal Date Card (HTML5 Canvas)
   ========================================================================== */
function initScratchCard() {
  const canvas = document.getElementById('scratch-canvas');
  const container = document.getElementById('scratch-container');
  const resetBtn = document.getElementById('btn-reset-scratch');
  const hintBadge = document.getElementById('scratch-hint-badge');

  if (!canvas || !container) return;

  const ctx = canvas.getContext('2d');
  let isDrawing = false;
  let isRevealed = false;

  function resizeAndPaint() {
    canvas.width = container.offsetWidth || 480;
    canvas.height = container.offsetHeight || 190;
    paintFoil();
  }

  function paintFoil() {
    isRevealed = false;
    ctx.globalCompositeOperation = 'source-over';

    // Metallic Gold Gradient Layer
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#c59b27');
    grad.addColorStop(0.3, '#f5e096');
    grad.addColorStop(0.6, '#d4af37');
    grad.addColorStop(1, '#917117');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle Gold Glitter Speckles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    for (let i = 0; i < 70; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        Math.random() * 2 + 1,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // Border line inside foil
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Decorative Callout Text on Foil
    ctx.fillStyle = '#4d0a16';
    ctx.font = 'bold 16px "Montserrat", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🪙 SCRATCH HERE TO REVEAL DATE 🪙', canvas.width / 2, canvas.height / 2 - 12);

    ctx.fillStyle = '#781324';
    ctx.font = 'bold 17px "Rasa", "Anek Gujarati", serif';
    ctx.fillText('॥ શુભ લગ્ન મુહૂર્ત જાણવા અહીં સ્ક્રેચ કરો ॥', canvas.width / 2, canvas.height / 2 + 16);

    if (hintBadge) {
      hintBadge.innerHTML = '<i class="fas fa-hand-sparkles"></i> Scratch with your finger or mouse!';
    }
  }

  function getPosition(e) {
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function scratch(e) {
    if (!isDrawing || isRevealed) return;
    e.preventDefault();

    const pos = getPosition(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
    ctx.fill();

    checkScratchPercentage();
  }

  function checkScratchPercentage() {
    if (isRevealed) return;
    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparentPixels = 0;
      const totalPixels = pixels.length / 4;

      // Sample every 16th pixel for performance
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] === 0) {
          transparentPixels += 4;
        }
      }

      const percent = (transparentPixels / totalPixels) * 100;
      if (percent > 40) {
        revealFull();
      }
    } catch (err) {}
  }

  function revealFull() {
    isRevealed = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (hintBadge) {
      hintBadge.innerHTML = '<i class="fas fa-check-circle" style="color: #2e7d32;"></i> 10 Dec 2026 Revealed! Save the date!';
    }

    const rect = canvas.getBoundingClientRect();
    triggerCelebrationConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  // Mouse Events
  canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    scratch(e);
  });
  window.addEventListener('mousemove', scratch);
  window.addEventListener('mouseup', () => { isDrawing = false; });

  // Touch Events for Mobile
  canvas.addEventListener('touchstart', (e) => {
    isDrawing = true;
    scratch(e);
  }, { passive: false });
  canvas.addEventListener('touchmove', scratch, { passive: false });
  window.addEventListener('touchend', () => { isDrawing = false; });

  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      paintFoil();
    });
  }

  window.addEventListener('resize', resizeAndPaint);
  setTimeout(resizeAndPaint, 200);
}

/* ==========================================================================
   Language Switcher Controller
   ========================================================================== */
function initLanguageSwitch() {
  const savedLang = localStorage.getItem('wedding_lang') || 'gu';
  setAppLanguage(savedLang);
}

function setAppLanguage(lang) {
  document.documentElement.setAttribute('data-lang', lang);
  localStorage.setItem('wedding_lang', lang);

  // Update button active states across top left and nav toggles
  document.querySelectorAll('.lang-btn, .nav-lang-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-lang') === lang || 
        (lang === 'gu' && (btn.id === 'btn-gu' || btn.classList.contains('lang-btn-gu'))) ||
        (lang === 'en' && (btn.id === 'btn-en' || btn.classList.contains('lang-btn-en')))) {
      btn.classList.add('active');
    }
  });
}

window.switchLanguage = function(lang) {
  setAppLanguage(lang);
};

/* ==========================================================================
   Heart Explosion Celebration Helper
   ========================================================================== */
function triggerCelebrationConfetti(originX, originY) {
  const count = 45;
  const heartSymbols = ['❤️', '💖', '💗', '💓', '✨', '💛', '💕'];
  const colors = ['#d4af37', '#781324', '#f5e096', '#e91e63', '#ff4081'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'heart-particle';
    el.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    el.style.position = 'fixed';
    el.style.left = `${originX}px`;
    el.style.top = `${originY}px`;
    el.style.fontSize = `${Math.random() * 18 + 14}px`;
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.pointerEvents = 'none';
    el.style.zIndex = '10001';
    el.style.textShadow = '0 2px 8px rgba(0,0,0,0.3)';
    el.style.transition = 'transform 1.4s cubic-bezier(0.15, 0.85, 0.35, 1.2), opacity 1.4s ease-out';
    document.body.appendChild(el);

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 220 + 90;
    const destX = Math.cos(angle) * velocity;
    const destY = Math.sin(angle) * velocity - 90;
    const rotation = Math.random() * 360 - 180;

    requestAnimationFrame(() => {
      el.style.transform = `translate(${destX}px, ${destY}px) scale(${Math.random() * 0.8 + 0.6}) rotate(${rotation}deg)`;
      el.style.opacity = '0';
    });

    setTimeout(() => {
      el.remove();
    }, 1500);
  }
}

/* ==========================================================================
   3. Live Countdown Timer (Target: 10 Dec 2026 10:00:00 AM IST)
   ========================================================================== */
function initCountdown() {
  const targetDate = new Date('2026-12-10T10:00:00+05:30').getTime();

  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');

  function update() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minutesEl) minutesEl.textContent = '00';
      if (secondsEl) secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   4. Traditional Shehnai / Ambient Soundscape Engine (Web Audio API)
   ========================================================================== */
function initAudioPlayer() {
  const musicBtn = document.getElementById('music-toggle-btn');
  if (!musicBtn) return;

  let isPlaying = false;
  let audioCtx = null;
  let sequenceTimer = null;

  const raagNotes = [
    261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25
  ];

  const melodyPattern = [
    0, 2, 3, 4, 6, 7, 6, 4, 3, 2, 0, 4, 6, 7, 8, 7, 6, 4, 2, 0
  ];
  let noteIndex = 0;

  function playShehnaiNote(freq, duration = 0.9) {
    if (!audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.01, audioCtx.currentTime + duration * 0.5);
      osc.frequency.exponentialRampToValueAtTime(freq, audioCtx.currentTime + duration);

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('Audio note play error:', e);
    }
  }

  function startIndianMelody() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    sequenceTimer = setInterval(() => {
      const noteFreq = raagNotes[melodyPattern[noteIndex % melodyPattern.length]];
      playShehnaiNote(noteFreq, 0.85);
      noteIndex++;
    }, 700);
  }

  function stopIndianMelody() {
    if (sequenceTimer) {
      clearInterval(sequenceTimer);
      sequenceTimer = null;
    }
  }

  musicBtn.addEventListener('click', () => {
    if (isPlaying) {
      stopIndianMelody();
      musicBtn.classList.remove('playing');
      musicBtn.innerHTML = '<i class="fas fa-music"></i>';
      musicBtn.setAttribute('title', 'Play Shehnai Music');
      isPlaying = false;
    } else {
      startIndianMelody();
      musicBtn.classList.add('playing');
      musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
      musicBtn.setAttribute('title', 'Pause Shehnai Music');
      isPlaying = true;
    }
  });
}

/* ==========================================================================
   5. Floating Hearts & Gold Dust Shower Effect
   ========================================================================== */
function initPetalsEffect() {
  const canvas = document.getElementById('petals-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const count = 30;
  const particles = [];

  const colors = [
    'rgba(212, 175, 55, 0.75)',  /* Gold */
    'rgba(245, 224, 150, 0.8)',  /* Champagne */
    'rgba(197, 27, 51, 0.65)',   /* Crimson Red */
    'rgba(255, 105, 180, 0.7)'   /* Pink Heart */
  ];

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 10 + 10,
      speedX: Math.random() * 1.2 - 0.6,
      speedY: Math.random() * 1.2 + 0.7,
      rotation: Math.random() * 360,
      rotSpeed: Math.random() * 1.5 - 0.75,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  function drawHeart(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    const s = p.size;
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(0, 0, -s / 2, 0, -s / 2, s * 0.3);
    ctx.bezierCurveTo(-s / 2, (s + s * 0.3) / 2, 0, s * 0.9, 0, s);
    ctx.bezierCurveTo(0, s * 0.9, s / 2, (s + s * 0.3) / 2, s / 2, s * 0.3);
    ctx.bezierCurveTo(s / 2, 0, 0, 0, 0, s * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.speedY;
      p.x += Math.sin(p.y * 0.01) + p.speedX;
      p.rotation += p.rotSpeed;

      if (p.y > height + 30) {
        p.y = -30;
        p.x = Math.random() * width;
      }
      drawHeart(p);
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   6. Photo Gallery Lightbox & Filter Tabs
   ========================================================================== */
function initGalleryLightbox() {
  const filterBtns = document.querySelectorAll('.gallery-tab-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  let currentIndex = 0;
  const imageSources = [];

  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const caption = item.getAttribute('data-caption') || 'Jigo & Seju Wedding Celebration';
    imageSources.push({ src: img.getAttribute('src'), caption: caption, category: item.getAttribute('data-category') });

    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    if (imageSources[currentIndex]) {
      modalImg.src = imageSources[currentIndex].src;
      modalCaption.textContent = imageSources[currentIndex].caption;
    }
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + imageSources.length) % imageSources.length;
    updateLightbox();
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % imageSources.length;
    updateLightbox();
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);
  if (nextBtn) nextBtn.addEventListener('click', showNext);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
}

/* ==========================================================================
   7. Interactive Venue Tabs (Sanosari & Ganeshgadh Ahir Samaj)
   ========================================================================== */
function initVenueTabs() {
  const tabs = document.querySelectorAll('.venue-tab-btn');
  const displays = document.querySelectorAll('.venue-card-display');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-venue');

      tabs.forEach(t => t.classList.remove('active'));
      displays.forEach(d => d.classList.remove('active'));

      tab.classList.add('active');
      const targetDisplay = document.getElementById(`venue-${targetId}`);
      if (targetDisplay) {
        targetDisplay.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   8. Digital RSVP & Live Wishes Board
   ========================================================================== */
function initRsvpAndWishes() {
  const rsvpForm = document.getElementById('wedding-rsvp-form');
  const wishesStream = document.getElementById('wishes-stream');
  const rsvpSuccessAlert = document.getElementById('rsvp-success-alert');

  const defaultWishes = [
    {
      name: "Ahir Family & Elders (વડીલો ના આશીર્વાદ)",
      time: "Auspicious Blessing",
      text: "જય દ્વારકાધીશ! જીગો અને સેજુ ને પ્રભુ શ્રી દ્વારકાધીશ સદાય સુખી અને સમૃદ્ધ રાખે. ખૂબ ખૂબ શુભેચ્છાઓ!"
    },
    {
      name: "Rohit & Friends Group",
      time: "2 hours ago",
      text: "Heartiest congratulations to Jigo Bhai & Seju Bhabhi! Super excited for the 3 days grand celebration in Kalyanpur!"
    },
    {
      name: "Vanita Patel & Musical Troupe",
      time: "1 day ago",
      text: "વાગડ ના ઘરેણાં તરફથી નવદંપતી ને અનંત શુભકામનાઓ! સંગીતમય વધામણાં!"
    }
  ];

  let storedWishes = [];
  try {
    const local = localStorage.getItem('jigo_seju_wishes');
    if (local) {
      storedWishes = JSON.parse(local);
    } else {
      storedWishes = defaultWishes;
      localStorage.setItem('jigo_seju_wishes', JSON.stringify(storedWishes));
    }
  } catch (e) {
    storedWishes = defaultWishes;
  }

  function renderWishes() {
    if (!wishesStream) return;
    wishesStream.innerHTML = '';
    storedWishes.forEach(wish => {
      const card = document.createElement('div');
      card.className = 'wish-item-card';
      card.innerHTML = `
        <div class="wish-header">
          <span class="wish-author"><i class="fas fa-heart" style="color: var(--color-primary); margin-right: 6px;"></i> ${escapeHtml(wish.name)}</span>
          <span class="wish-time">${escapeHtml(wish.time)}</span>
        </div>
        <p class="wish-text">${escapeHtml(wish.text)}</p>
      `;
      wishesStream.appendChild(card);
    });
  }

  renderWishes();

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('rsvp-name').value.trim();
      const phone = document.getElementById('rsvp-phone').value.trim();
      const events = Array.from(document.querySelectorAll('input[name="attending_events"]:checked')).map(cb => cb.value).join(', ');
      const count = document.getElementById('rsvp-guests').value;
      const message = document.getElementById('rsvp-message').value.trim();

      if (!name) return;

      const newWish = {
        name: name,
        time: "Just now",
        text: message || `Warm wishes and RSVP confirmed for ${count} guest(s)! Excited to celebrate together!`
      };

      storedWishes.unshift(newWish);
      try {
        localStorage.setItem('jigo_seju_wishes', JSON.stringify(storedWishes));
      } catch (err) {}

      renderWishes();

      rsvpForm.reset();
      if (rsvpSuccessAlert) {
        rsvpSuccessAlert.style.display = 'block';
        setTimeout(() => {
          rsvpSuccessAlert.style.display = 'none';
        }, 6000);
      }
    });
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/* ==========================================================================
   9. Add to Calendar (.ics) Generator
   ========================================================================== */
function initCalendarGenerator() {
  const calBtns = document.querySelectorAll('.btn-add-calendar');

  calBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Jigo & Seju Wedding//IN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        "UID:jigo-seju-wedding-2026@ahir.dwarka",
        "DTSTART:20261208T043000Z",
        "DTEND:20261210T183000Z",
        "SUMMARY:Jigo & Seju Royal Wedding Celebrations (જીગો & સેજુ શુભ લગ્ન)",
        "DESCRIPTION:Three-day wedding festivities for Jigo & Seju: Sagai (8 Dec), Mandap Muhurt & Preetibhojan (9 Dec), Grand Wedding Ceremony (10 Dec).",
        "LOCATION:Ganeshgadh Ahir Samaj, Kalyanpur, Devbhumi Dwarka, Gujarat 361320",
        "STATUS:CONFIRMED",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute("download", "Jigo_Seju_Wedding_Dec2026.ics");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  });
}

/* ==========================================================================
   10. WhatsApp Share Invitation Link
   ========================================================================== */
function initWhatsAppShare() {
  const shareBtns = document.querySelectorAll('.btn-whatsapp-share');

  shareBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const text = encodeURIComponent(
        `💐 *॥ શ્રી ગણેશાય નમઃ ॥ જય દ્વારકાધીશ ॥* 💐\n\n` +
        `You are cordially invited to the auspicious Wedding Celebrations of:\n` +
        `💍 *JIGO & SEJU* (જીગો & સેજુ)\n\n` +
        `📅 *Dates:* 8, 9 & 10 December 2026\n` +
        `📍 *Ceremonies & Venues:*\n` +
        `• 8 Dec: Sagai (Sanosari Ahir Samaj)\n` +
        `• 9 Dec: Mandap Muhurt & Dinner 9:00 PM (Sanosari Ahir Samaj)\n` +
        `• 10 Dec: Grand Wedding Ceremony (Ganeshgadh Ahir Samaj, Kalyanpur, Devbhumi Dwarka)\n\n` +
        `🌟 Special Performances by Singer Vanita Patel (વાગડ નું ઘરેનુ), Devin Odedra (બારડીનો મોરલો) & Fardin Khumbhiya Dhol Team!\n\n` +
        `View our official digital invitation website and scratch to reveal the date here:\n` +
        window.location.href
      );

      window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    });
  });
}

/* ==========================================================================
   11. Sticky Navbar Scroll Effect
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.site-navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   12. Mobile Menu Toggle
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('open')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }
}
