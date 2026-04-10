/* ─── CUSTOM CURSOR ─── */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .work-card, .service-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
    follower.style.opacity = '0.5';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.opacity = '1';
  });
});

/* ─── NAVBAR SCROLL ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

/* ─── HAMBURGER MENU ─── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

/* ─── ACTIVE NAV LINK (SCROLL SPY) ─── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navItems.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}, { passive: true });

/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger children
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function addRevealClasses() {
  // Elements that need the reveal class added automatically
  const autoEls = document.querySelectorAll(
    '.service-card, .work-card, .stat-item, .testimonial-card, .step, .faq-item, .section-header, .about-grid, .contact-inner'
  );
  autoEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.dataset.delay = (i % 4) * 80;
  });

  // Observe all elements that have the reveal class (whether added above or in HTML)
  const allReveals = document.querySelectorAll('.reveal');
  allReveals.forEach(el => {
    revealObserver.observe(el);
  });
}
addRevealClasses();

/* ─── COUNTER ANIMATION ─── */
function animateCounter(el, target) {
  let start = 0;
  const duration = 1800;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statsSection = document.querySelector('.stats');
let countersStarted = false;
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    document.querySelectorAll('.stat-num').forEach(el => {
      animateCounter(el, parseInt(el.dataset.count));
    });
  }
}, { threshold: 0.3 });
if (statsSection) statsObserver.observe(statsSection);

/* ─── WORK FILTER ─── */
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    workCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        // trigger reflow
        void card.offsetWidth;
        card.style.animation = 'fadeUp 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ─── FAQ ACCORDION ─── */
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ─── CONTACT FORM (WhatsApp Integration) ─── */
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;

    // WhatsApp Number (User can replace this)
    const phone = "91XXXXXXXXXX";

    const text = `*New Inquiry from Portfolio*%0A%0A` +
      `*Name:* ${name}%0A` +
      `*Email:* ${email}%0A` +
      `*Service:* ${service}%0A` +
      `*Message:* ${message}`;

    const wpUrl = `https://wa.me/${phone}?text=${text}`;

    const btn = form.querySelector('.btn-primary');
    const origText = btn.textContent;
    btn.textContent = '✓ Redirecting...';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

    setTimeout(() => {
      window.open(wpUrl, '_blank');
      btn.textContent = origText;
      btn.style.background = '';
      form.reset();
    }, 1000);
  });
}

/* ─── VIDEO HOVER PLAY ─── */
document.querySelectorAll('.work-card').forEach(card => {
  const video = card.querySelector('video');
  if (!video) return;

  card.addEventListener('mouseenter', () => {
    video.play().catch(e => { }); // catch to avoid log spam if play is blocked
  });

  card.addEventListener('mouseleave', () => {
    video.pause();
    // optional: reset to start
    // video.currentTime = 0;
  });
});

/* ─── SLIDING HERO GLOWS (Optimized) ─── */
const glow1 = document.querySelector('.glow-1');
const glow2 = document.querySelector('.glow-2');
let lastX = 0, lastY = 0;
let ticking = false;

document.addEventListener('mousemove', e => {
  lastX = e.clientX;
  lastY = e.clientY;

  if (!ticking) {
    window.requestAnimationFrame(() => {
      if (glow1 && glow2) {
        const x = (lastX / window.innerWidth - 0.5) * 40;
        const y = (lastY / window.innerHeight - 0.5) * 40;
        glow1.style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
        glow2.style.transform = `translate(${-x * 0.4}px, ${-y * 0.4}px)`;
      }
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ─── FAN GALLERY INTERactivity (Performance Adjusted) ─── */
const fanCards = document.querySelectorAll('.fan-card');
const fanClasses = ['card-1', 'card-2', 'card-3', 'card-4', 'card-5'];

fanCards.forEach((card) => {
  card.addEventListener('click', () => {
    let currentClass = '';
    fanClasses.forEach(c => {
      if (card.classList.contains(c)) currentClass = c;
    });

    const currentIndex = fanClasses.indexOf(currentClass);
    const offset = 2 - currentIndex; 
    if (offset === 0) return; 

    shiftGallery(offset);
  });
});

function shiftGallery(offset) {
  const cardsArray = Array.from(fanCards);
  const currentMapping = cardsArray.map(card => {
    let clsIdx = -1;
    fanClasses.forEach((c, i) => {
      if (card.classList.contains(c)) clsIdx = i;
    });
    return clsIdx;
  });

  cardsArray.forEach((card, i) => {
    const oldIdx = currentMapping[i];
    let newIdx = (oldIdx + offset) % 5;
    if (newIdx < 0) newIdx += 5;

    fanClasses.forEach(c => card.classList.remove(c));
    card.classList.add(fanClasses[newIdx]);

    // Intelligent Video Management: Only play center card (index 2)
    const video = card.querySelector('video');
    if (newIdx === 2) {
      if (video) {
        video.setAttribute('preload', 'auto');
        video.play().catch(() => { });
        video.style.opacity = '1';
      }
    } else {
      if (video) {
        video.pause();
        video.style.opacity = '0.7'; // dimmed side videos
      }
    }
  });
}

