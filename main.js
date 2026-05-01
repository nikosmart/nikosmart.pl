import './style.css';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize Smooth Scrolling (Lenis)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Integrate Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0, 0);

// Custom Cursor Logic
const cursor = document.querySelector('.cursor');
const links = document.querySelectorAll('a, .work-card, button');

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: "power2.out"
    });
  });

  links.forEach(link => {
    link.addEventListener('mouseenter', () => cursor.classList.add('active'));
    link.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
} else {
  if (cursor) cursor.style.display = 'none'; // Hide cursor on touch devices
}

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
if(navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.classList.toggle('menu-open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
}

// Translations Logic
const translations = {
  pl: {
    // --- case study shared ---
    back_to_projects: "← Wróć do Projektów",
    meta_role: "Rola",
    meta_tech: "Technologie",
    meta_result: "Rezultat",
    case_challenge: "Wyzwanie",
    case_solution: "Rozwiązanie",
    case_study_label: "Case Study",
    // --- main page ---
    nav_about: "O mnie",
    nav_work: "Projekty",
    nav_pricing: "Cennik",
    nav_expertise: "Umiejętności",
    nav_contact: "Kontakt",
    hero_badge: "Otwarty na nowe zlecenia",
    hero_title_1: "Inżynieria",
    hero_title_2: "cyfrowej doskonałości",
    hero_subtitle: "Jestem Nikos. Full-stack developer i specjalista AI tworzący kompletne, wdrożone produkty cyfrowe — od precyzyjnych interfejsów po systemy czasu rzeczywistego.",
    hero_btn_work: "Zobacz Projekty",
    hero_btn_contact: "Napisz do mnie",
    about_title_1: "Opanowanie",
    about_title_2: "od A do Z",
    about_desc: "Od skomplikowanych architektur backendowych w <strong>C++</strong> i <strong>Node.js</strong> do oszałamiających, perfekcyjnych frontendów w <strong>HTML, CSS i JS</strong> - buduję kompletne systemy. Moja wiedza obejmuje też <strong>integrację AI</strong>, tworząc inteligentne aplikacje, które wydają się żyć.",
    stat_1_title: "Full-Stack",
    stat_1_desc: "Od Frontu do Backu",
    stat_2_title: "AI-Native",
    stat_2_desc: "Inteligentne Rozwiązania",
    stat_3_title: "Pro UI/UX",
    stat_3_desc: "Pixel-perfect design",
    work_title: "Wybrane",
    work_title_2: "Projekty",
    work_subtitle: "Prezentacja moich najnowszych prac, łączących głębię techniczną z wizualną elegancją.",
    view_project: "Zobacz Projekt",
    desc_phonekom: "Branding i Web Design",
    desc_ferreira: "Identyfikacja Wizualna i UI",
    desc_wwwdeto: "Platforma SaaS Full-Stack",
    desc_aura: "Osobisty System OS z AI",
    desc_zycie: "Panel Śledzenia Nawyków",
    desc_goldbot: "Automatyczny Bot Tradingowy",
    pricing_title: "Transparentny",
    pricing_title_2: "Cennik",
    pricing_subtitle: "Stałe pakiety lub wycena indywidualna — bez niespodzianek.",
    price_base: "Starter",
    price_base_price: "od 800 zł",
    price_base_desc: "Landing page lub strona promocyjna dla małych firm, freelancerów i lokalnych marek.",
    feature_1: "Do 5 podstron, w pełni responsywna",
    feature_2: "Formularz kontaktowy + podstawowe SEO",
    feature_3: "Realizacja w 1–2 tygodnie",
    feature_3b: "Unikalny design, zero szablonów",
    price_popular: "Najpopularniejszy",
    price_pro: "Pro",
    price_pro_price: "od 2 500 zł",
    price_pro_desc: "Pełnostackowa aplikacja lub platforma biznesowa z backendem, panelem admina i live danymi.",
    feature_4: "Frontend + backend (Node.js / PHP)",
    feature_5: "Panel admina + baza danych (Supabase)",
    feature_6: "Integracja REST API lub WebSocket",
    feature_6b: "Realizacja w 3–6 tygodni",
    price_custom: "Enterprise",
    price_custom_price: "Wycena",
    price_custom_desc: "Systemy niestandardowe — integracja AI, silniki algorytmiczne, boty tradingowe, złożone architektury.",
    feature_7: "Integracja AI / LLM",
    feature_8: "Systemy algorytmiczne i real-time",
    feature_9: "Moduły C++ dla krytycznej wydajności",
    feature_9b: "Długoterminowe wsparcie i skalowanie",
    btn_get_started: "Rozpocznij",
    btn_contact_us: "Porozmawiajmy",
    expertise_title: "Zdolności",
    expertise_title_2: "Inżynieryjne",
    expertise_subtitle: "Od prostej strony po silnik tradingowy działający 24/7 — pokrywam cały spektrum.",
    service_1_title: "Full-Stack Web Development",
    service_1_desc: "Kompletne produkty webowe — frontendy React/Vite, backendy Node.js lub PHP, bazy Supabase i REST API. Wdrożone i gotowe na produkcję.",
    service_2_title: "Integracja AI i LLM",
    service_2_desc: "Osadzanie AI w realnych produktach — interfejsy czatu, parsery języka naturalnego, automatyzacja LLM i przepływy prompt-engineered z OpenAI, Anthropic i innymi.",
    service_3_title: "Systemy Real-Time i Trading",
    service_3_desc: "Serwery WebSocket, live feed danych, algorytmiczne silniki tradingowe (EMA, RSI, ATR). Zbudowałem GoldBot — działający 24/7 bot XAU/USD na Heroku.",
    service_4_title: "Premium UI/UX Design",
    service_4_desc: "Perfekcyjne interfejsy budowane od zera — bez szablonów. Glassmorphism, animacje GSAP, 3D model-viewer, responsywne na wszystkich urządzeniach.",
    service_5_title: "Platformy biznesowe i CRM",
    service_5_desc: "Panele admina, dashboardy do zarządzania leadami, narzędzia CRM i portale klientów. Dla firm potrzebujących wewnętrznych narzędzi, które naprawdę działają.",
    service_6_title: "Programowanie systemów (C++)",
    service_6_desc: "Moduły wymagające wydajności, logika algorytmiczna i systemy, gdzie JavaScript nie jest wystarczająco szybki. C++ na warstwie obliczeniowej, Node.js dla API.",
    contact_title: "Zbudujmy razem",
    contact_title_2: "coś wielkiego.",
    contact_subtitle: "Obecnie przyjmuję nowe projekty. Opisz swój pomysł — odpiszę w ciągu 24h.",
    contact_response: "Odpowiedź w ciągu 24h",
    form_name: "Imię i nazwisko",
    form_email: "Email",
    form_type: "Typ projektu",
    form_message: "Wiadomość",
    btn_send: "Wyślij wiadomość",
    form_note: "Darmowa 20-minutowa konsultacja w pakiecie.",
    form_success: "Wiadomość wysłana! Odezwę się w ciągu 24h.",
    desc_wwwdeto: "Platforma SaaS Full-Stack",
    desc_ferreira: "Identyfikacja Wizualna i UI",
  }
};

const i18nElements = document.querySelectorAll('[data-i18n]');
translations.en = {};

i18nElements.forEach(el => {
  translations.en[el.getAttribute('data-i18n')] = el.innerHTML;
});

function applyLang(lang) {
  if (!translations[lang]) return;
  i18nElements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  document.documentElement.lang = lang === 'pl' ? 'pl' : 'en';
  setTimeout(() => ScrollTrigger.refresh(), 100);
}

// Persist language across pages
const savedLang = localStorage.getItem('portfolio-lang') || 'pl';

const langBtns = document.querySelectorAll('.lang-btn');

// Apply saved language on load
if (savedLang !== 'en') {
  applyLang(savedLang);
  langBtns.forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-lang') === savedLang);
  });
}

langBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.getAttribute('data-lang');
    langBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    localStorage.setItem('portfolio-lang', lang);
    applyLang(lang);
  });
});


// Animations

// 1. Hero Animations
if(document.querySelector('.hero-title')) {
  const tl = gsap.timeline();
  tl.from('.hero-badge', { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.2 })
    .from('.hero-title', { y: 50, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.6")
    .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
    .from('.hero-cta a', { y: 20, opacity: 0, duration: 0.6, stagger: 0.2, ease: "power3.out" }, "-=0.4");
}

// 2. Scroll Animations

// About Section Reveal
if(document.querySelector('.about-text')) {
  gsap.from('.about-text > *', {
    scrollTrigger: { trigger: '.about', start: "top 75%" },
    y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
    immediateRender: false
  });

  gsap.from('.skill-tag', {
    scrollTrigger: { trigger: '.skills-showcase', start: "top 80%" },
    scale: 0.8, duration: 0.5, stagger: 0.05, ease: "back.out(1.5)",
    clearProps: "transform"
  });
}

// Horizontal Scroll for Work Section
const workContainer = document.querySelector('.work-container');
const workGrid = document.querySelector('.work-grid');

if (workGrid && workContainer && window.innerWidth > 1024) {
  let scrollWidth;

  const initHorizontalScroll = () => {
    // Sort gallery cards by image aspect ratio — tallest first, shortest last
    document.querySelectorAll('.work-gallery .work-grid').forEach(grid => {
      const cards = Array.from(grid.querySelectorAll('.work-card'));
      cards.sort((a, b) => {
        const ia = a.querySelector('img'), ib = b.querySelector('img');
        return (ib.naturalHeight / ib.naturalWidth) - (ia.naturalHeight / ia.naturalWidth);
      });
      cards.forEach(c => grid.appendChild(c));
    });

    scrollWidth = workGrid.scrollWidth - window.innerWidth;

    gsap.to(workGrid, {
      x: () => -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: workContainer,
        start: "top top",
        pin: true,
        pinSpacing: true,
        scrub: 1,
        end: () => "+=" + scrollWidth,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      }
    });
  };

  // Wait for images to load so scrollWidth is accurate
  window.addEventListener('load', initHorizontalScroll);
}

// Pricing Reveal
if(document.querySelector('.price-card')) {
  gsap.from('.price-card', {
    scrollTrigger: { trigger: '.pricing', start: "top 80%" },
    y: 40, opacity: 0, duration: 0.7, stagger: 0.15, ease: "power3.out",
    immediateRender: false
  });
}

// Services Reveal
if(document.querySelector('.service-card')) {
  gsap.from('.service-card', {
    scrollTrigger: { trigger: '.expertise', start: "top 80%" },
    y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
    immediateRender: false
  });
}

// Contact Reveal
if(document.querySelector('.glass-panel')) {
  gsap.from('.glass-panel', {
    scrollTrigger: { trigger: '.contact', start: "top 80%" },
    scale: 0.97, y: 30, opacity: 0, duration: 0.9, ease: "power3.out",
    immediateRender: false
  });
}

// ── Screenshot zoom + mouse-pan (browser-mockup & gallery cards) ────
function attachZoomPan(el, scale) {
  const img = el.querySelector('img');
  if (!img) return;
  let active = false;

  el.addEventListener('mouseenter', () => {
    active = true;
    img.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
    img.style.transform = `scale(${scale})`;
  });

  el.addEventListener('mousemove', (e) => {
    if (!active) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    img.style.transition = 'transform-origin 0.08s linear';
    img.style.transformOrigin = `${x}% ${y}%`;
  });

  el.addEventListener('mouseleave', () => {
    active = false;
    img.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform-origin 0.45s ease';
    img.style.transform = 'scale(1)';
    img.style.transformOrigin = '50% 0%';
  });
}

document.querySelectorAll('.browser-mockup').forEach(el => attachZoomPan(el, 1.65));
document.querySelectorAll('.work-gallery .card-image').forEach(el => attachZoomPan(el, 2.5));

// ── Case Study Animations ────────────────────────────────────────────
if (document.querySelector('.case-study-hero')) {
  gsap.timeline()
    .from('.case-study-hero h1', {
      y: 60, opacity: 0, duration: 1, ease: "power3.out", delay: 0.15
    })
    .from('.case-study-hero > p', {
      y: 30, opacity: 0, duration: 0.8, ease: "power3.out"
    }, "-=0.55")
    .from('.case-study-hero .browser-mockup', {
      y: 70, opacity: 0, scale: 0.97, duration: 1.2, ease: "power3.out"
    }, "-=0.5");

  gsap.from('.project-meta .meta-item', {
    scrollTrigger: { trigger: '.project-meta', start: "top 82%" },
    y: 30, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power3.out"
  });

  document.querySelectorAll('.project-content h2').forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 85%" },
      y: 30, opacity: 0, duration: 0.7, ease: "power3.out"
    });
  });

  document.querySelectorAll('.project-content p').forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 88%" },
      y: 20, opacity: 0, duration: 0.6, ease: "power3.out"
    });
  });

  const bottomMockup = document.querySelector('.container:last-of-type .browser-mockup');
  if (bottomMockup) {
    gsap.from(bottomMockup, {
      scrollTrigger: { trigger: bottomMockup, start: "top 80%" },
      y: 60, opacity: 0, scale: 0.97, duration: 1.2, ease: "power3.out"
    });
  }
}

// Drag-to-scroll for gallery
document.querySelectorAll('.gallery-scroll').forEach(el => {
  let isDown = false, startX, scrollLeft;
  el.addEventListener('mousedown', e => { isDown = true; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft; });
  el.addEventListener('mouseleave', () => { isDown = false; });
  el.addEventListener('mouseup', () => { isDown = false; });
  el.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    el.scrollLeft = scrollLeft - (e.pageX - el.offsetLeft - startX);
  });
});

// Contact form handler
window.handleContact = function(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const success = document.getElementById('form-success');
  btn.disabled = true;
  btn.textContent = '…';

  const body = {
    name: form.elements['name'].value,
    email: form.elements['email'].value,
    type: form.elements['cf-type'].value,
    message: form.elements['message'].value,
  };

  fetch(`https://formsubmit.co/ajax/nikodemstanekk@gmail.com`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ ...body, _captcha: 'false', _subject: `Portfolio contact: ${body.name}` }),
  })
    .then(r => r.json())
    .then(() => {
      form.reset();
      success.style.display = 'block';
    })
    .catch(() => {
      window.location.href = `mailto:nikodemstanekk@gmail.com?subject=Portfolio inquiry&body=${encodeURIComponent(body.message)}`;
    })
    .finally(() => {
      btn.disabled = false;
      const lang = localStorage.getItem('portfolio-lang') || 'en';
      btn.textContent = lang === 'pl' ? 'Wyślij wiadomość' : 'Send Message';
    });
};
