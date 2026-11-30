/**
 * Royal Wedding Invitation Website - Er. Jigar & Sejal (એન્જી. જીગર & સેજલ)
 * Interactive Controller:
 * 1. Cinematic Red Curtain (Parda) Opening & Dori Pull Animation
 * 2. Interactive Gold Scratch-To-Reveal Date Card
 * 3. Countdown, Audio, Lightbox, Wishes redirect, Maps, Petals
 */

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitch();
  initScratchCard();
  initCountdown();
  initAudioPlayer();
  initPetalsEffect();
  initGalleryLightbox();
  initVideoModal();
  initVenueTabs();
  initWishesForm();
  initCalendarGenerator();
  initWhatsAppShare();
  initNavbarScroll();
  initMobileMenu();
  initReopenBtns();
  initScrollReveal();
});

/* ==========================================================================
   1. Reopen / Scroll-to-Top Buttons (formerly Curtain Reopen)
   The old curtain animation is removed. These buttons now just scroll to top.
   ========================================================================== */
function initReopenBtns() {
  const reopenBtns = document.querySelectorAll('.btn-reopen-envelope');
  reopenBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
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
      let sampledPixels = 0;
      for (let i = 3; i < pixels.length; i += 16) {
        sampledPixels++;
        if (pixels[i] === 0) {
          transparentPixels++;
        }
      }

      const percent = (transparentPixels / sampledPixels) * 100;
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
  canvas.style.touchAction = 'none';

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
  let savedLang = 'gu';
  try {
    savedLang = localStorage.getItem('wedding_lang') || 'gu';
  } catch (e) {}
  setAppLanguage(savedLang);
}

function setAppLanguage(lang) {
  document.documentElement.setAttribute('data-lang', lang);
  try {
    localStorage.setItem('wedding_lang', lang);
  } catch (e) {}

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
   3. Live Countdown Timer (Target: 9 Dec 2026 10:00:00 AM IST)
   ========================================================================== */
function initCountdown() {
  const targetDate = new Date('2026-12-09T10:00:00+05:30').getTime();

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
   4. Traditional Wedding Music Player (HTML5 Audio)
   ========================================================================== */

function initAudioPlayer() {
  /* The intro screen owns the single audio element (#bg-wedding-audio, background.mp3).
     The old floating music-toggle-btn (#music-toggle-btn) is superseded by #bg-music-ctrl
     which is wired in the intro script. We keep this function as a no-op stub so that
     any external callers don't throw. window.playWeddingMusic is set by the intro script. */
  const musicBtn = document.getElementById('music-toggle-btn');
  if (musicBtn) {
    // Keep the old button hidden – the new #bg-music-ctrl replaces it
    musicBtn.style.display = 'none';
  }
}

/* ==========================================================================
   5. Floating Hearts & Gold Dust Shower Effect
   ========================================================================== */
function initPetalsEffect() {
  const canvas = document.getElementById('petals-canvas');
  if (!canvas) return;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    canvas.remove();
    return;
  }
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const count = window.innerWidth < 600 ? 12 : 24;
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

  let animationFrame;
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
    animationFrame = requestAnimationFrame(animate);
  }

  animate();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrame);
    } else {
      animate();
    }
  });
}

/* ==========================================================================
   6. Photo Gallery Lightbox & Filter Tabs
   ========================================================================== */
function initGalleryLightbox() {
  const filterBtns = document.querySelectorAll('.gallery-tab-btn');
  const galleryGrid = document.querySelector('.gallery-grid');

  const uploadedGalleryPhotos = [
    { file: 'ahir-ahirani-1.jpg', title: 'Ahir & Ahirani', subtitle: '' },
    { file: 'ahir-ahirani-2.jpg', title: 'Ahir & Ahirani', subtitle: '' },
    { file: 'green-1.jpg', title: 'Partners in Every Step', subtitle: '' },
    { file: 'green-2.jpg', title: 'The Royal Charm', subtitle: '' },
    { file: 'blue-1.jpg', title: 'Two Souls, One Story', subtitle: '' },
    { file: 'blue-2.jpg', title: 'Hello, My Forever!', subtitle: '' },
    { file: 'blue-3.jpg', title: 'Partners in Every Chapter', subtitle: '' },
    { file: 'red-pink.jpg', title: 'The Royal Charm', subtitle: '' }
  ];

  if (galleryGrid) {
    uploadedGalleryPhotos.forEach((photo, index) => {
      const item = document.createElement('div');
      item.className = 'gallery-item uploaded-gallery-item';
      item.setAttribute('data-category', 'moments');
      item.setAttribute('data-caption', photo.subtitle ? `${photo.title} - ${photo.subtitle}` : photo.title);
      item.innerHTML = `
        <img src="assets/images/gallery/${photo.file}" alt="${photo.title}" loading="lazy">
        <div class="gallery-overlay">
          <h4>${photo.title}</h4>
          ${photo.subtitle ? `<p>${photo.subtitle}</p>` : ''}
        </div>
        <div class="gallery-zoom-btn"><i class="fas fa-expand-alt"></i></div>
      `;
      galleryGrid.appendChild(item);
    });
  }

  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const galleryPrev = document.getElementById('gallery-prev');
  const galleryNext = document.getElementById('gallery-next');

  let currentIndex = 0;
  const imageSources = [];
  let visibleIndices = [];

  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const caption = item.getAttribute('data-caption') || 'Jigar & Sejal Wedding Celebration';
    imageSources.push({ src: img.getAttribute('src'), caption: caption, category: item.getAttribute('data-category') });

    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  visibleIndices = imageSources.map((_, index) => index);

  function updateGalleryControls() {
    if (!galleryGrid || !galleryPrev || !galleryNext) return;
    const maxScroll = galleryGrid.scrollWidth - galleryGrid.clientWidth;
    galleryPrev.disabled = galleryGrid.scrollLeft <= 2;
    galleryNext.disabled = galleryGrid.scrollLeft >= maxScroll - 2;
  }

  function scrollGallery(direction) {
    if (!galleryGrid) return;
    galleryGrid.scrollBy({ left: direction * Math.max(galleryGrid.clientWidth * 0.78, 260), behavior: 'smooth' });
  }

  if (galleryPrev) galleryPrev.addEventListener('click', () => scrollGallery(-1));
  if (galleryNext) galleryNext.addEventListener('click', () => scrollGallery(1));
  if (galleryGrid) {
    galleryGrid.addEventListener('scroll', updateGalleryControls, { passive: true });
    window.addEventListener('resize', updateGalleryControls);
    setTimeout(updateGalleryControls, 100);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const isVisible = filter === 'all' || item.getAttribute('data-category') === filter;
        if (isVisible) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });

      visibleIndices = imageSources
        .map((source, index) => source.category === filter || filter === 'all' ? index : -1)
        .filter(index => index !== -1);
      if (galleryGrid) galleryGrid.scrollTo({ left: 0, behavior: 'smooth' });
      updateGalleryControls();
    });
  });

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    if (imageSources[currentIndex]) {
      modalImg.src = imageSources[currentIndex].src;
      modalCaption.textContent = imageSources[currentIndex].caption;
    }
  }

  function showPrev() {
    const currentVisiblePosition = Math.max(0, visibleIndices.indexOf(currentIndex));
    currentIndex = visibleIndices[(currentVisiblePosition - 1 + visibleIndices.length) % visibleIndices.length];
    updateLightbox();
  }

  function showNext() {
    const currentVisiblePosition = Math.max(0, visibleIndices.indexOf(currentIndex));
    currentIndex = visibleIndices[(currentVisiblePosition + 1) % visibleIndices.length];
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

/* ============================================================================
   7. Video teaser modal
   ========================================================================== */
function initVideoModal() {
  const trigger = document.getElementById('video-play-btn');
  const modal = document.getElementById('video-modal');
  const closeBtn = document.getElementById('video-modal-close');
  const video = document.getElementById('wedding-video');

  if (!trigger || !modal || !closeBtn || !video) return;

  function closeVideo() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    video.pause();
    document.body.style.overflow = '';
  }

  function openVideo() {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    video.play().catch(() => {});
  }

  trigger.addEventListener('click', openVideo);
  closeBtn.addEventListener('click', closeVideo);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeVideo();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('active')) closeVideo();
  });
}

/* ============================================================================
   8. Interactive Venue Tabs (Sanosari & Ganeshgadh Ahir Samaj)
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
   8. Simplified Blessings Form & Wishes Feed (Redirects to WhatsApp)
   ========================================================================== */
function initWishesForm() {
  const wishesForm = document.getElementById('wedding-rsvp-form');
  const wishesStream = document.getElementById('wishes-stream');
  const successAlert = document.getElementById('rsvp-success-alert');

  const defaultWishes = [
    {
      name: "Lagariya Family",
      time: "Auspicious Blessing",
      text: "જીગર અને સેજલને સુખી દાંપત્યજીવન માટે હાર્દિક શુભેચ્છાઓ!"
    }
  ];

  let storedWishes = [];
  try {
    const local = localStorage.getItem('jigar_sejal_wishes_v2');
    if (local) {
      storedWishes = JSON.parse(local);
    } else {
      storedWishes = defaultWishes;
      localStorage.setItem('jigar_sejal_wishes_v2', JSON.stringify(storedWishes));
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

  if (wishesForm) {
    wishesForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('rsvp-name').value.trim();
      const message = document.getElementById('rsvp-message').value.trim();

      if (!name || !message) return;

      // Add to local guest list
      const newWish = {
        name: name,
        time: "Just now",
        text: message
      };

      storedWishes.unshift(newWish);
      try {
        localStorage.setItem('jigar_sejal_wishes_v2', JSON.stringify(storedWishes));
      } catch (err) {}

      renderWishes();
      wishesForm.reset();

      // Format WhatsApp Pre-filled text message
      const textMessage = 
        `💐 *જીગર અને સેજલ શુભ લગ્ન શુભેચ્છા* 💐\n\n` +
        `*તરફથી:* ${name}\n` +
        `*શુભેચ્છા સંદેશ:* ${message}\n\n` +
        `શ્રી જીગર અને સેજલ ના સુખી દાંપત્યજીવન ની શુભકામનાઓ! ❤️`;

      const encodedText = encodeURIComponent(textMessage);
      const whatsappNumber = "9157275348";
      const whatsappUrl = `https://api.whatsapp.com/send?phone=91${whatsappNumber}&text=${encodedText}`;

      // Open in a new tab to redirect to WhatsApp
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      if (successAlert) {
        successAlert.style.display = 'block';
        setTimeout(() => {
          successAlert.style.display = 'none';
        }, 5000);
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
   9. Google Calendar Event Link
   ========================================================================== */
function initLegacyCalendarGenerator() {
  // Retained only for backwards compatibility with external callers.
  return;

  const calBtns = document.querySelectorAll('.btn-add-calendar');

  calBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      const eventDetails = [
        'Three-day wedding festivities for Er. Jigar & Sejal.',
        '8 Dec: Sagai Ceremony — Sanosari Ahir Samaj.',
        '9 Dec: Mandap Ropan & Bhojan Samaroh at 7:30 PM — Sanosari Ahir Samaj.',
        '10 Dec: Grand Wedding Ceremony — Ganeshgadh Ahir Samaj.',
        'Reminder time: 8 December 2026 at 12:00 PM IST.'
      ].join('\n');

      const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: 'Er. Jigar & Sejal — Royal Wedding Celebrations',
        dates: '20261208T120000/20261210T230000',
        ctz: 'Asia/Kolkata',
        details: eventDetails,
        location: 'Sanosari & Ganeshgadh Ahir Samaj, Kalyanpur, Devbhumi Dwarka, Gujarat 361320'
      });

      window.location.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
      return;

      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Jigar & Sejal Wedding//IN",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        "UID:jigar-sejal-wedding-2026@ahir.dwarka",
        "DTSTART:20261208T043000Z",
        "DTEND:20261210T183000Z",
        "SUMMARY:Er. Jigar & Sejal Royal Wedding Celebrations (જીગર & સેજલ શુભ લગ્ન)",
        "DESCRIPTION:Three-day wedding festivities for Er. Jigar & Sejal: Sagai (8 Dec), Mandap Ropan & Bhojan Samaroh (9 Dec at 7:30 PM), Grand Wedding Ceremony (10 Dec).",
        "LOCATION:Ganeshgadh Ahir Samaj, Kalyanpur, Devbhumi Dwarka, Gujarat 361320",
        "STATUS:CONFIRMED",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute("download", "Jigar_Sejal_Wedding_Dec2026.ics");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  });
}

/* ============================================================================
   9. Calendar Export (Apple Calendar ICS + Google Calendar template)
   ========================================================================== */
const WEDDING_CALENDAR_EVENTS = [
  {
    uid: 'jigar-sejal-08-dec-2026@ahir.dwarka',
    title: 'Jigar & Sejal — Sagai and Goldhana Ceremony',
    allDay: true,
    start: '20261208',
    end: '20261209',
    location: 'Sanosari Ahir Samaj, Kalyanpur, Devbhumi Dwarka, Gujarat 361320',
    description: '8 December 2026 — Sagai and Goldhana ceremony for Jigar & Sejal.',
  },
  {
    uid: 'jigar-sejal-09-dec-2026@ahir.dwarka',
    title: 'Jigar & Sejal — 9 December Wedding Celebrations',
    start: '20261209T100000',
    end: '20261209T230000',
    location: 'Sanosari Ahir Samaj, Kalyanpur, Devbhumi Dwarka, Gujarat 361320',
    description: [
      '9 December 2026 wedding functions for Jigar & Sejal.',
      'Mandap Ropan Muhurt — 9:00 AM.',
      'Peethi ceremony — 7:00 PM.',
      'Bhojan Samaroh — 7:30 PM.',
      'Dandiya Raas — 9:30 PM.',
      'Reminder: 8 December 2026 at 10:00 AM IST.'
    ].join('\n'),
    alarm: '20261208T043000Z'
  },
  {
    uid: 'jigar-sejal-10-dec-2026@ahir.dwarka',
    title: 'Jigar & Sejal — Grand Wedding Ceremony',
    start: '20261210T081500',
    end: '20261210T230000',
    location: 'Ganeshgadh Ahir Samaj, Kalyanpur, Devbhumi Dwarka, Gujarat 361320',
    description: [
      '10 December 2026 grand wedding ceremony for Jigar & Sejal.',
      'Jaan procession and welcome — 8:15 AM.',
      'Hast Melap — 10:45 AM.'
    ].join('\n')
  }
];

function icsEscape(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function foldIcsLine(line) {
  const encoder = new TextEncoder();
  const firstLineLimit = 75;
  const continuationLimit = 74;
  const parts = [];
  let chunk = '';
  let chunkBytes = 0;
  let limit = firstLineLimit;

  for (const character of line) {
    const characterBytes = encoder.encode(character).length;
    if (chunk && chunkBytes + characterBytes > limit) {
      parts.push(chunk);
      chunk = '';
      chunkBytes = 0;
      limit = continuationLimit;
    }
    chunk += character;
    chunkBytes += characterBytes;
  }

  if (chunk) parts.push(chunk);
  return parts.map((part, index) => index === 0 ? part : ` ${part}`).join('\r\n');
}

function buildWeddingIcs() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jigar & Sejal Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Jigar & Sejal Wedding',
    'X-WR-TIMEZONE:Asia/Kolkata',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'X-LIC-LOCATION:Asia/Kolkata',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE'
  ];

  WEDDING_CALENDAR_EVENTS.forEach(event => {
    lines.push('BEGIN:VEVENT', `UID:${event.uid}`, 'DTSTAMP:20261130T000000Z');

    if (event.allDay) {
      lines.push(`DTSTART;VALUE=DATE:${event.start}`, `DTEND;VALUE=DATE:${event.end}`);
    } else {
      lines.push(`DTSTART;TZID=Asia/Kolkata:${event.start}`, `DTEND;TZID=Asia/Kolkata:${event.end}`);
    }

    lines.push(
      `SUMMARY:${icsEscape(event.title)}`,
      `DESCRIPTION:${icsEscape(event.description)}`,
      `LOCATION:${icsEscape(event.location)}`,
      'STATUS:CONFIRMED',
      'SEQUENCE:0'
    );

    if (event.alarm) {
      lines.push(
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        'DESCRIPTION:Jigar & Sejal wedding reminder',
        `TRIGGER;VALUE=DATE-TIME:${event.alarm}`,
        'END:VALARM'
      );
    }

    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');
  return lines.map(foldIcsLine).join('\r\n') + '\r\n';
}

function isAppleCalendarDevice() {
  const userAgent = navigator.userAgent || '';
  const isAppleTouchDevice = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return /iPad|iPhone|iPod/.test(userAgent) || isAppleTouchDevice;
}

function isAndroidCalendarDevice() {
  return /Android/i.test(navigator.userAgent || '');
}

function openWeddingIcs(openInCalendarApp = false) {
  const blob = new Blob([buildWeddingIcs()], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  if (isAppleCalendarDevice() || openInCalendarApp) {
    window.location.href = url;
    return;
  }

  const link = document.createElement('a');
  link.href = url;
  link.download = 'Jigar_Sejal_Wedding_Dec2026.ics';
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function openGoogleWeddingCalendar() {
  const primaryEvent = WEDDING_CALENDAR_EVENTS.find(event => !event.allDay);
  const details = [
    '8 December 2026 — Sagai and Goldhana Ceremony (no reminder)',
    '',
    primaryEvent.description,
    '',
    '10 December 2026 — Grand Wedding Ceremony',
    'Jaan procession and welcome — 8:15 AM',
    'Hast Melap — 10:45 AM',
    'Location: Ganeshgadh Ahir Samaj, Kalyanpur, Devbhumi Dwarka, Gujarat 361320'
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: primaryEvent.title,
    dates: `${primaryEvent.start}/${primaryEvent.end}`,
    ctz: 'Asia/Kolkata',
    details,
    location: primaryEvent.location
  });

  window.location.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
}

let calendarInitialized = false;

function initCalendarGenerator() {
  if (calendarInitialized) return;
  calendarInitialized = true;

  const calBtns = document.querySelectorAll('.btn-add-calendar');
  const icsBtns = document.querySelectorAll('.btn-download-ics');

  calBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (isAppleCalendarDevice() || isAndroidCalendarDevice()) {
        openWeddingIcs(true);
      } else {
        openGoogleWeddingCalendar();
      }
    });
  });

  icsBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openWeddingIcs(isAppleCalendarDevice() || isAndroidCalendarDevice());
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
        `💍 *Er. JIGAR & SEJAL* (જીગર & સેજલ)\n\n` +
        `📅 *Dates:* 8, 9 & 10 December 2026\n` +
        `📍 *Ceremonies & Venues:*\n` +
        `• 8 Dec: Sagai (Sanosari Ahir Samaj)\n` +
        `• 9 Dec: Mandap Ropan & Bhojan Samaroh 7:30 PM (Sanosari Ahir Samaj)\n` +
        `• 10 Dec: Grand Wedding Ceremony (Ganeshgadh Ahir Samaj, Kalyanpur, Devbhumi Dwarka)\n\n` +
        `🌟 Star Performances by Vanita Patel and Devin Odedra!\n\n` +
        `View our official digital invitation website and scratch to reveal the date here:\n` +
        window.location.href
      );

      window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  });
}

/* ==========================================================================
   11. Sticky Navbar Scroll Effect
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.site-navbar');
  if (!navbar) return;

  const updateNavbar = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });

  const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
  }
}

/* ==========================================================================
   12. Mobile Menu Toggle
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (toggleBtn && navMenu) {
    toggleBtn.setAttribute('aria-expanded', 'false');
    navMenu.id = navMenu.id || 'primary-navigation';
    toggleBtn.setAttribute('aria-controls', navMenu.id);

    const closeMenu = () => {
      navMenu.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        if (isOpen) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(event.target) && !toggleBtn.contains(event.target)) {
        closeMenu();
      }
    });
  }
}

/* ==========================================================================
   13. Scroll Reveal Animation for Special Credit Section
   Smooth bottom -> top reveal when section enters the viewport
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (!revealElements.length) return;

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }
}

