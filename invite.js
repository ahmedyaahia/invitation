(function () {
  const c = window.INVITE_CONFIG;
  const m = c.media;

  const $ = (id) => document.getElementById(id);

  const arabicDigits = (n) => String(n);

  $('groomAr').textContent = c.groom;
  $('brideAr').textContent = c.bride;
  $('namesEn').textContent = `${c.groomEn} & ${c.brideEn}`;
  $('footerNames').textContent = `${c.groom} & ${c.bride}`;
  document.title = `${c.groom} & ${c.bride} Wedding`;

  $('galleryTitle').textContent = c.galleryTitle || 'Our Moments';
  $('galleryIntro').textContent = c.galleryIntro || c.story;
  $('welcomeTitle').textContent = c.welcomeTitle || 'Welcome!';
  $('welcomeText').textContent = c.welcomeText || c.story;

  const wedding = new Date(c.date);
  const formatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: c.timeZone
  }).format(wedding);

  $('heroDate').textContent = c.dateDisplayEn || formatted;
  $('fullDate').textContent = formatted;
  $('venue').textContent = c.venue;
  $('venueEn').textContent = [c.venueEn, c.addressEn].filter(Boolean).join(' · ');
  $('venueSub').textContent = c.address;
  $('mapLink').href = c.mapUrl;

  $('envClosed').src = m.envelopeClosed;
  $('envVideo').poster = m.envelopePoster;
  $('envVideo').src = m.envelopeOpenVideo;
  $('heroVideo').poster = m.heroPoster;
  $('heroVideo').src = m.heroVideo;
  $('music').src = m.music;
  if (m.venueSketch) $('venueSketch').src = m.venueSketch;

  const track = $('galleryTrack');
  const buildSlide = (src, i) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `صورة ${i + 1}`;
    img.loading = 'lazy';
    img.addEventListener('click', () => openLightbox(src));
    return img;
  };

  m.gallery.forEach((src, i) => track.appendChild(buildSlide(src, i)));
  m.gallery.forEach((src, i) => track.appendChild(buildSlide(src, i + m.gallery.length)));

  function tick() {
    const delta = Math.max(0, wedding.getTime() - Date.now());
    const vals = [
      Math.floor(delta / 86400000),
      Math.floor(delta / 3600000) % 24,
      Math.floor(delta / 60000) % 60,
      Math.floor(delta / 1000) % 60
    ];
    ['days', 'hours', 'minutes', 'seconds'].forEach((id, i) => {
      $(id).textContent = arabicDigits(String(vals[i]).padStart(2, '0'));
    });
  }
  tick();
  setInterval(tick, 1000);

  const gate = $('envelopeGate');
  const app = $('inviteApp');
  const envVideo = $('envVideo');
  const sealBtn = $('sealBtn');
  const audio = $('music');
  const musicToggle = $('musicToggle');
  let opened = false;
  let opening = false;
  function finishOpen() {
    if (opened) return;
    opened = true;
    gate.classList.add('is-done');
    document.body.classList.remove('locked');
    app.classList.add('is-visible');
    const hero = $('heroVideo');
    hero.muted = true;
    hero.play().catch(() => {});
  }
  async function tryPlayMusic() {
    try { await audio.play(); musicToggle.textContent = '❚❚'; }
    catch { musicToggle.textContent = '♫'; }
  }
  function openEnvelope() {
    if (opening || opened) return;
    opening = true;
    if (audio.paused) tryPlayMusic();
    gate.classList.add('is-opening');
    sealBtn.disabled = true;
    // The opening is guaranteed even when the external video is unavailable.
    const fallback = setTimeout(finishOpen, 1900);
    if (envVideo.getAttribute('src')) {
      envVideo.play().then(() => {
        envVideo.classList.add('is-playing');
        envVideo.addEventListener('ended', () => {clearTimeout(fallback);finishOpen();}, {once:true});
      }).catch(() => {});
    }
  }
  gate.addEventListener('click', openEnvelope);
  gate.addEventListener('keydown', e => {if(e.key==='Enter'||e.key===' '){e.preventDefault();openEnvelope();}});
  gate.setAttribute('tabindex','0');
  sealBtn.addEventListener('click', openEnvelope);
  musicToggle.addEventListener('click', async () => {
    if (!audio.paused) {
      audio.pause();
      musicToggle.textContent = '♫';
      musicToggle.setAttribute('aria-label', 'تشغيل الموسيقى');
      return;
    }
    await tryPlayMusic();
  });
  tryPlayMusic();

  $('rsvp').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('guestName').value.trim();
    const message = $('guestMessage').value.trim();

    if (!name || !message) {
      alert('Please enter your name and wish');
      return;
    }

    const submitButton = e.currentTarget.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
      const response = await fetch(`${c.supabaseUrl}/rest/v1/wedding_wishes`, {
        method: 'POST',
        headers: {
          apikey: c.supabasePublishableKey,
          Authorization: `Bearer ${c.supabasePublishableKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({ name, message })
      });

      if (!response.ok) throw new Error(await response.text());

      e.target.reset();
      alert('Your wish was sent successfully');
    } catch (error) {
      console.error('تعذر إرسال التهنئة', error);
      alert('Unable to send your wish. Please try again');
    } finally {
      submitButton.disabled = false;
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const lightbox = $('lightbox');
  const lightboxImg = $('lightboxImg');

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('is-open');
    document.body.classList.add('locked');
  }

  $('lightboxClose').addEventListener('click', () => {
    lightbox.classList.remove('is-open');
    if (opened) document.body.classList.remove('locked');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) $('lightboxClose').click();
  });
})();
