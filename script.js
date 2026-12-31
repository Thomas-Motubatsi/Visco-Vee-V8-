const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

const analyticsMeasurementId = 'G-D70KZB4T0S';
const tagManagerId = 'GTM-MF2V8JWT';
const analyticsConsentKey = 'visco-vee-analytics-consent';
const cookieBanner = document.getElementById('cookieBanner');
const cookieBannerStatus = document.getElementById('cookieBannerStatus');
let analyticsInitialized = false;
let analyticsAllowed = false;
const trackedScrollDepth = new Set();

function updateAnalyticsConsent(isAllowed) {
  analyticsAllowed = isAllowed;

  if (window.gtag) {
    window.gtag('consent', 'update', {
      analytics_storage: isAllowed ? 'granted' : 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
  }

  if (!isAllowed) return;
  if (analyticsInitialized) {
    trackScrollDepth();
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  window.gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  window.gtag('js', new Date());
  window.gtag('config', analyticsMeasurementId, { send_page_view: false });

  const googleTag = document.createElement('script');
  googleTag.async = true;
  googleTag.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsMeasurementId}`;
  document.head.appendChild(googleTag);

  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const tagManager = document.createElement('script');
  tagManager.async = true;
  tagManager.src = `https://www.googletagmanager.com/gtm.js?id=${tagManagerId}`;
  document.head.appendChild(tagManager);

  analyticsInitialized = true;
  window.gtag('event', 'page_view', {
    page_title: document.title,
    page_location: window.location.href,
    page_referrer: document.referrer
  });
  trackScrollDepth();
}

function saveAnalyticsConsent(isAllowed) {
  try {
    window.localStorage.setItem(analyticsConsentKey, isAllowed ? 'granted' : 'denied');
  } catch {
    cookieBannerStatus.textContent = 'Your choice could not be saved in this browser. Analytics will remain disabled.';
    return;
  }

  cookieBanner.hidden = true;
  cookieBannerStatus.textContent = '';
  updateAnalyticsConsent(isAllowed);
}

function trackScrollDepth() {
  if (!analyticsAllowed || !analyticsInitialized || !window.gtag) return;

  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = scrollableHeight > 0
    ? Math.floor((window.scrollY / scrollableHeight) * 100)
    : 100;

  [25, 50, 75, 90, 100].forEach((threshold) => {
    const key = `${window.location.pathname}:${threshold}`;
    if (scrollPercent >= threshold && !trackedScrollDepth.has(key)) {
      trackedScrollDepth.add(key);
      window.gtag('event', 'scroll_depth', { percent_scrolled: threshold });
    }
  });
}

if (cookieBanner) {
  let savedConsent = null;
  try {
    savedConsent = window.localStorage.getItem(analyticsConsentKey);
  } catch {
    cookieBannerStatus.textContent = 'Analytics is off because this browser does not allow saving your privacy choice.';
  }

  if (savedConsent === 'granted') {
    updateAnalyticsConsent(true);
  } else if (savedConsent !== 'denied') {
    cookieBanner.hidden = false;
  }

  document.getElementById('acceptAnalytics').addEventListener('click', () => saveAnalyticsConsent(true));
  document.getElementById('rejectAnalytics').addEventListener('click', () => saveAnalyticsConsent(false));
  document.querySelectorAll('[data-cookie-settings]').forEach((button) => {
    button.addEventListener('click', () => {
      cookieBanner.hidden = false;
      document.getElementById('acceptAnalytics').focus();
    });
  });

  window.addEventListener('scroll', trackScrollDepth, { passive: true });
  window.addEventListener('resize', trackScrollDepth);
}

if (navToggle && siteNav) {
  const setNavOpen = (isOpen) => {
    siteNav.classList.toggle('is-open', isOpen);
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  };

  navToggle.addEventListener('click', () => {
    setNavOpen(!siteNav.classList.contains('is-open'));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setNavOpen(false));
  });

  window.addEventListener('click', (event) => {
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) {
      setNavOpen(false);
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      setNavOpen(false);
      navToggle.focus();
    }
  });
}

const revealTargets = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, observerRef) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observerRef.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add('is-visible'));
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (window.gsap && window.ScrollTrigger) {
  window.gsap.registerPlugin(window.ScrollTrigger);

  if (!prefersReducedMotion) {
    window.gsap.from('.process-grid article', {
      x: 80,
      autoAlpha: 0,
      duration: 0.7,
      stagger: 0.18,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#how-it-works',
        start: 'top 82%',
        once: true
      }
    });

    window.gsap.from('.category-card', {
      y: 24,
      scale: 0.97,
      autoAlpha: 0,
      duration: 0.55,
      stagger: 0.09,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.category-grid',
        start: 'top 85%',
        once: true
      }
    });
  }
}

const categoryCards = document.querySelectorAll('.category-card');
const overlay = document.getElementById('portfolioOverlay');
const overlayBackdrop = document.getElementById('overlayBackdrop');
const overlayClose = document.getElementById('overlayClose');
const overlayPrev = document.getElementById('overlayPrev');
const overlayNext = document.getElementById('overlayNext');
const overlayCategory = document.getElementById('overlayCategory');
const overlayTitle = document.getElementById('overlayTitle');
const overlayGrid = document.getElementById('overlayGrid');
let lastGalleryTrigger = null;

const galleryDefinitions = {
  'workwear': {
    name: 'Workwear',
    folder: 'Workwear photos',
    files: [
      'Workwear1.jpeg',
      'Workwear2.jpeg',
      'Workwear3.jpeg',
      'Workwear4.jpeg',
      'Workwear5.jpeg',
      'Workwear6.jpeg',
      'Workwear7.jpeg',
      'Workwear8.jpeg'
    ]
  },
  'machines': {
    name: 'Machines',
    folder: 'Machine Photos',
    files: [
      'Machine photo1.jpeg',
      'Machine photo2.jpeg',
      'Machine photo3.jpeg',
      'Machine photo4.jpeg',
      'Machine photo5.jpeg',
      'Machine photo6.jpeg',
      'Machine photo7.jpeg',
      'Machine photo8.jpeg',
      'Machine photo9.jpeg',
      'Machine photo10.jpeg',
      'Machine photo11.jpeg'
    ]
  },
  'marketing': {
    name: 'Marketing Materials',
    folder: 'Marketing Materials photos',
    files: [
      'Marketing Materials Phots1.jpeg',
      'Marketing Materials Phots2.jpeg',
      'Marketing Materials Phots3.jpeg',
      'Marketing Materials Phots4.jpeg',
      'Marketing Materials Phots6.jpeg',
      'Marketing Materials Phots7.jpeg',
      'Marketing Materials Phots8.jpeg',
      'Marketing Materials Phots9.jpeg',
      'Marketing Materials Phots10.jpeg',
      'Marketing Materials Phots11.jpeg',
      'Marketing Materials Phots12.jpeg',
      'Marketing Materials Phots13.jpeg',
      'Marketing Materials Phots14.jpeg'
    ]
  },
  'plain-apparel': {
    name: 'Plain Apparel',
    folder: 'Plain apparel',
    files: [
      'Plain apparel1.jpeg',
      'Plain apparel2.jpeg',
      'Plain apparel3.jpeg',
      'Plain apparel4.jpeg',
      'Plain apparel5.jpeg',
      'Plain apparel6.jpeg',
      'Plain apparel7.jpeg',
      'Plain apparel8.jpeg'
    ]
  },
  'printing-services': {
    name: 'Printing Services',
    folder: 'Print services photos',
    files: [
      'Printing services photo1.jpeg',
      'Printing services photo2.jpeg',
      'Printing services photo3.jpeg',
      'Printing services photo4.jpeg',
      'Printing services photo5.jpeg',
      'Printing services photo6.jpeg',
      'Printing services photo7.jpeg',
      'Printing services photo8.jpeg',
      'Printing services photo9.jpeg',
      'Printing services photo10.jpeg',
      'Printing services photo11.jpeg'
    ]
  }
};

function openGallery(category, trigger) {
  const gallery = galleryDefinitions[category];
  if (!gallery) return;

  lastGalleryTrigger = trigger;
  overlayCategory.textContent = gallery.name;
  overlayTitle.textContent = `Related images for ${gallery.name}`;
  overlayGrid.innerHTML = '';
  overlayGrid.scrollLeft = 0;

  gallery.files.forEach((file) => {
    const img = document.createElement('img');
    img.src = `${gallery.folder}/${file}`;
    img.alt = `${gallery.name} portfolio image`;
    overlayGrid.appendChild(img);
  });

  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('gallery-open');
  overlayClose.focus();

  if (window.gsap && !prefersReducedMotion) {
    window.gsap.from(overlayGrid.querySelectorAll('img'), {
      x: -36,
      autoAlpha: 0,
      duration: 0.42,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility'
    });
  }
}

function closeGallery() {
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('gallery-open');
  overlayGrid.innerHTML = '';
  if (lastGalleryTrigger) {
    lastGalleryTrigger.focus();
    lastGalleryTrigger = null;
  }
}

function scrollGallery(direction) {
  overlayGrid.scrollBy({
    left: direction * Math.min(overlayGrid.clientWidth * 0.8, 460),
    behavior: prefersReducedMotion ? 'auto' : 'smooth'
  });
}

if (overlay) {
  categoryCards.forEach((card) => {
    card.addEventListener('click', (event) => {
      event.preventDefault();

      const category = card.dataset.category;
      openGallery(category, card);
    });
  });

  overlayBackdrop.addEventListener('click', closeGallery);
  overlayClose.addEventListener('click', closeGallery);
  overlayPrev.addEventListener('click', () => scrollGallery(-1));
  overlayNext.addEventListener('click', () => scrollGallery(1));

  document.addEventListener('keydown', (event) => {
    if (!overlay.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      closeGallery();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollGallery(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollGallery(1);
    }
  });
}

const quoteForm = document.getElementById('quoteForm');

if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const status = document.getElementById('quoteStatus');
    const submitButton = quoteForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    status.textContent = '';

    fetch(quoteForm.action, {
      method: 'POST',
      body: new FormData(quoteForm),
      headers: { 'Accept': 'application/json' },
      credentials: 'same-origin'
    })
      .then(async (response) => {
        const responseText = await response.text();
        let result;

        try {
          result = JSON.parse(responseText);
        } catch {
          throw new Error(
            'The form service returned an unexpected response. Please try again later.'
          );
        }

        if (!response.ok) {
          const serviceMessage = result.errors?.map((error) => error.message).join(' ');
          throw new Error(serviceMessage || result.error || result.message || 'Unable to send your quote request.');
        }
        status.classList.add('is-success');
        status.textContent = result.ok
          ? 'Thank you. Your quote request has been sent.'
          : (result.message || 'Thank you. Your quote request has been sent.');
        if (analyticsAllowed && window.gtag) {
          window.gtag('event', 'generate_lead', { form_name: 'quote_request' });
        }
        quoteForm.reset();
      })
      .catch((error) => {
        status.classList.remove('is-success');
        if (error instanceof TypeError) {
          status.textContent = 'Could not connect to the form service. Check your connection and try again.';
        } else {
          status.textContent = error.message || 'Unable to send your quote request.';
        }
      })
      .finally(() => {
        submitButton.disabled = false;
        submitButton.textContent = 'Submit quote request';
      });
  });
}
