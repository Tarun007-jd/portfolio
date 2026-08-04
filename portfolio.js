// Highlight nav link by current section
const navLinks = document.querySelectorAll('.navbar a');
const sections = document.querySelectorAll('section[id]');

function setActiveById(id) {
  navLinks.forEach(link => {
    const isMatch = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', isMatch);
  });
}

// Handle menu toggle for mobile
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

if (menuIcon && navbar) {
  menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
  });
}

// Observe sections via scroll for robust scroll spy
window.addEventListener('scroll', () => {
  let currentId = '';
  const scrollY = window.scrollY;

  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    if (scrollY >= top - window.innerHeight / 3) {
      currentId = sec.getAttribute('id');
    }
  });

  // Handle the absolute bottom of the page
  if (window.innerHeight + scrollY >= document.body.offsetHeight - 50) {
    currentId = sections[sections.length - 1].getAttribute('id');
  }

  if (currentId) {
    setActiveById(currentId);
  }

  // Header sticky class and hide menu on scroll
  const header = document.querySelector('.header');
  if (header) {
    header.classList.toggle('scrolled', scrollY > 50);
  }

  if (menuIcon && navbar) {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
  }
});

// Handle clicks and hash navigation
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    setActiveById(id);
  });
});

window.addEventListener('hashchange', () => {
  const id = location.hash.replace('#', '');
  if (id) setActiveById(id);
});

// Reveal headings on scroll
const headingObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-in');
    } else {
      entry.target.classList.remove('reveal-in');
    }
  });
}, { root: null, rootMargin: '0px 0px -20% 0px', threshold: 0.1 });

// Observe all headings with reveal-init class
document.querySelectorAll('.heading.reveal-init').forEach(heading => {
  headingObserver.observe(heading);
});

// Set initial active state on page load
window.addEventListener('load', () => {
  const hash = location.hash.replace('#', '') || 'home';
  setActiveById(hash);

  // Trigger reveal for visible headings on load
  document.querySelectorAll('.heading.reveal-init').forEach(heading => {
    const rect = heading.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (isVisible) {
      heading.classList.add('reveal-in');
    }
  });
});

// Text rotator for the role in .text-animation
(function () {
  const target = document.querySelector('.text-animation');
  if (!target) return;

  const roles = ["Full Stack Developer", "Problem Solver", "Programmer", "Web Developer", "Mobile App Developer"];
  let r = 0, i = 0, del = false;

  function tick() {
    const word = roles[r];
    // type or delete
    i += del ? -1 : 1;
    target.textContent = word.slice(0, i);

    // speeds
    const typing = 80, deleting = 45, hold = 1200, nextDelay = 300;

    let delay = del ? deleting : typing;

    if (!del && i === word.length) { del = true; delay = hold; }
    else if (del && i === 0) { del = false; r = (r + 1) % roles.length; delay = nextDelay; }

    setTimeout(tick, delay);
  }

  // start after a short initial delay
  setTimeout(tick, 400);
})();

// Interactive starfield background for Home section
(function () {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [], w, h, mouseX = 0, mouseY = 0;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    initStars();
  }

  function initStars() {
    // Adjust count to balance having all stars be larger sparkles
    const count = Math.floor((w * h) / 2250);
    stars = new Array(count).fill(0).map(() => {
      // Determine star color based on real star temperatures roughly
      const colorType = Math.random();
      let r, g, b;
      if (colorType < 0.6) {
        // White-blue
        r = 200 + Math.random() * 55;
        g = 220 + Math.random() * 35;
        b = 255;
      } else if (colorType < 0.8) {
        // Pure white
        r = 240 + Math.random() * 15;
        g = 240 + Math.random() * 15;
        b = 255;
      } else if (colorType < 0.95) {
        // Yellowish
        r = 255;
        g = 250 + Math.random() * 5;
        b = 200 + Math.random() * 40;
      } else {
        // Reddish
        r = 255;
        g = 180 + Math.random() * 40;
        b = 150 + Math.random() * 40;
      }

      return {
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2, // depth for parallax and scaling
        type: Math.random() < 0.5 ? 'star' : 'sparkle',
        r: Math.random() < 0.7 ? (Math.random() * 1.5 + 0.5) : (Math.random() * 3.5 + 1.5),
        twinkleOffset: Math.random() * Math.PI * 2,
        // Most stars twinkle
        twinkleAmp: Math.random() < 0.8 ? (Math.random() * 0.5 + 0.3) : 0,
        rgb: `${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)}`,
        baseAlpha: Math.random() * 0.5 + 0.3
      };
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    // subtle nebula glow
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.8, 0, w * 0.5, h * 0.8, Math.max(w, h));
    grad.addColorStop(0, 'rgba(102,126,234,0.08)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const now = Date.now();

    stars.forEach(s => {
      const parallaxX = (mouseX - w / 2) * 0.002 * s.z;
      const parallaxY = (mouseY - h / 2) * 0.002 * s.z;
      let x = s.x - parallaxX;
      let y = s.y - parallaxY;

      // Wrap around so stars don't leave edges bare on mouse move
      if (x < 0) x += w;
      else if (x > w) x -= w;
      if (y < 0) y += h;
      else if (y > h) y -= h;

      const drawSize = s.r * s.z;

      ctx.beginPath();
      if (s.type === 'star') {
        const spikes = 5;
        const outerRadius = drawSize;
        const innerRadius = drawSize * 0.4;
        const step = Math.PI / spikes;
        let rot = (Math.PI / 2) * 3;
        ctx.moveTo(x, y - outerRadius);
        for (let i = 0; i < spikes; i++) {
          ctx.lineTo(x + Math.cos(rot) * outerRadius, y + Math.sin(rot) * outerRadius);
          rot += step;
          ctx.lineTo(x + Math.cos(rot) * innerRadius, y + Math.sin(rot) * innerRadius);
          rot += step;
        }
      } else {
        ctx.moveTo(x, y - drawSize);
        ctx.quadraticCurveTo(x, y, x + drawSize, y);
        ctx.quadraticCurveTo(x, y, x, y + drawSize);
        ctx.quadraticCurveTo(x, y, x - drawSize, y);
        ctx.quadraticCurveTo(x, y, x, y - drawSize);
      }
      ctx.closePath();

      let alpha = s.baseAlpha;
      if (s.twinkleAmp > 0) {
        alpha += Math.sin(now * s.twinkleSpeed + s.twinkleOffset) * s.twinkleAmp;
        alpha = Math.max(0.1, Math.min(alpha, 1)); // clamp alpha
      }

      ctx.fillStyle = `rgba(${s.rgb}, ${alpha})`;
      ctx.fill();

      // Optional: Add a subtle glow specifically for the larger stars
      if (s.r > 2.0 && alpha > 0.4) {
        const glowSize = drawSize * 2.0;
        
        ctx.beginPath();
        if (s.type === 'star') {
          const spikes = 5;
          const glowInner = glowSize * 0.4;
          const step = Math.PI / spikes;
          let rotGlow = (Math.PI / 2) * 3;
          ctx.moveTo(x, y - glowSize);
          for (let i = 0; i < spikes; i++) {
            ctx.lineTo(x + Math.cos(rotGlow) * glowSize, y + Math.sin(rotGlow) * glowSize);
            rotGlow += step;
            ctx.lineTo(x + Math.cos(rotGlow) * glowInner, y + Math.sin(rotGlow) * glowInner);
            rotGlow += step;
          }
        } else {
          ctx.moveTo(x, y - glowSize);
          ctx.quadraticCurveTo(x, y, x + glowSize, y);
          ctx.quadraticCurveTo(x, y, x, y + glowSize);
          ctx.quadraticCurveTo(x, y, x - glowSize, y);
          ctx.quadraticCurveTo(x, y, x, y - glowSize);
        }
        ctx.closePath();
        
        ctx.fillStyle = `rgba(${s.rgb}, ${alpha * 0.3})`;
        ctx.fill();
      }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  window.addEventListener('resize', resize);
  resize();
  draw();
})();

// Image skeleton & fallback finalize
document.querySelectorAll('.project-img-wrapper img').forEach(img => {
  const parent = img.parentElement;
  function done() { parent.classList.remove('skeleton'); }
  if (img.complete && img.naturalWidth) done();
  else {
    img.addEventListener('load', done);
    img.addEventListener('error', done);
  }
});

// Toggle Certificates View All/View Less
function toggleCertificates() {
  const hiddenCerts = document.querySelectorAll('.certificate-card.hidden-cert');
  const btn = document.getElementById('viewAllBtn');

  const anyShown = Array.from(hiddenCerts).some(c => c.classList.contains('show-cert'));
  const show = !anyShown;

  hiddenCerts.forEach(cert => {
    cert.classList.toggle('show-cert', show);
  });

  btn.textContent = show ? 'View Less' : 'View All';

  if (show && hiddenCerts[0]) {
    setTimeout(() => {
      hiddenCerts[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }
}

// Certificate image click -> open modal
function openImageModal(src, alt) {
  const modal = document.getElementById('imageModal');
  const img = document.getElementById('imageModalImg');
  img.src = src;
  img.alt = alt || 'Certificate preview';
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeImageModal() {
  const modal = document.getElementById('imageModal');
  const img = document.getElementById('imageModalImg');
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  img.src = '';
  document.body.style.overflow = '';
}

// Delegate clicks on certificate images
document.addEventListener('click', (e) => {
  const img = e.target.closest('.certificate-img img');
  if (!img) return;
  openImageModal(img.currentSrc || img.src, img.alt);
});

// Apply accurate certificate metadata (title, issuer, year)
window.addEventListener('DOMContentLoaded', () => {
  const meta = [
    { title: 'Universal Human Values (6-day Online Students\' Workshop)', issued_by: 'All India Council for Technical Education (AICTE)', year: '2025', match: ['AICTE'] },
    { title: 'Prompt Engineering for Everyone', issued_by: 'Cognitive Class', year: '2025', match: ['cognitive prompt', 'Cognitive'] },
    { title: 'Prompt Engineering', issued_by: 'Infosys Springboard', year: '2025', match: ['Info prompt'] },
    { title: 'Artificial Intelligence Foundation Certification', issued_by: 'Infosys Springboard', year: '2025', match: ['Info AI foundation'] },
    { title: 'Python (Basic)', issued_by: 'HackerRank', year: '2025', match: ['Hackrank python basic', 'HackerRank'] },
    { title: 'Networking and Web Technology', issued_by: 'Infosys Springboard', year: '2025', match: ['Info web tech'] },
    { title: 'Principles of Generative AI Certification', issued_by: 'Infosys Springboard', year: '2025', match: ['Info gen AI'] },
    { title: 'Applied Generative AI Certification', issued_by: 'Infosys Springboard', year: '2025', match: ['Info Applied AI'] },
    { title: 'Artificial Intelligence Primer Certification', issued_by: 'Infosys Springboard', year: '2025', match: ['Info AI primer'] },
    { title: 'Mastering CSS', issued_by: 'Infosys Springboard', year: '2025', match: ['Info Mastering CSS'] },
    { title: 'Enhancing Soft Skills and Personality', issued_by: 'NPTEL (Indian Institute of Technology Kanpur)', year: '2025', match: ['NPTEL 1'] },
    { title: 'Introduction to Networking', issued_by: 'NVIDIA (offered through Coursera)', year: '2025', match: ['NVIDIA'] },
    { title: 'Python Coder', issued_by: 'Kaggle', year: '2025', match: ['Kaggle Python Coder'] },
    { title: 'Basics of Python', issued_by: 'UniAthena (in partnership with Cambridge International Qualifications, UK)', year: '2025', match: ['Uniathena Basics Python'] },
    { title: 'Understanding Incubation and Entrepreneurship', issued_by: 'NPTEL (Indian Institute of Technology Bombay)', year: '2025', match: ['NPTEL 2'] },
    { title: 'Python for Data Science', issued_by: 'Karpagam Academy of Higher Education & GeeksforGeeks Campus Body - KAHE', year: '2025', match: ['Python_Data_Science', 'Workshop'] },
    { title: 'Generative AI in Practice', issued_by: 'Sololearn', year: '2025', match: ['Sololearn Generative AI in Practice'] },
  ];

  const cards = document.querySelectorAll('.certificate-card');
  cards.forEach(card => {
    const img = card.querySelector('.certificate-img img');
    const infoTitle = card.querySelector('.certificate-info h3');
    const infoIssuer = card.querySelector('.certificate-info .issuer');
    const infoYear = card.querySelector('.certificate-info .year');
    if (!img || !infoTitle || !infoIssuer || !infoYear) return;

    const src = (img.getAttribute('src') || '').toLowerCase();
    const found = meta.find(m => m.match.some(k => src.includes(k.toLowerCase())));
    if (found) {
      infoTitle.textContent = found.title;
      infoIssuer.textContent = `Issued by: ${found.issued_by}`;
      infoYear.textContent = `Year: ${found.year}`;
    }
  });
});

// Intercept Contact Form Submission to prevent redirect
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    // UI Loading state
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.style.opacity = '0.7';
    submitBtn.disabled = true;

    const formData = new FormData(contactForm);
    const actionUrl = contactForm.getAttribute('action');

    fetch(actionUrl, {
      method: 'POST',
      body: formData,
      mode: 'no-cors' // Google Apps Script requires this for cross-origin silently
    })
      .then(() => {
        // Success!
        contactForm.style.display = 'none';
        successMessage.style.display = 'block';
        contactForm.reset();
      })
      .catch(error => {
        console.error('Error!', error.message);
        alert("Oops! There was a problem submitting your form.");
      })
      .finally(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.opacity = '1';
        submitBtn.disabled = false;
      });
  });
}

// Function to text success message and show form again
window.resetForm = function () {
  successMessage.style.display = 'none';
  contactForm.style.display = 'block';
};

// ===== ABOUT SECTION: Animated Stat Counters =====
(function () {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (!statNumbers.length) return;

  let counted = false;

  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800; // ms
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }

    requestAnimationFrame(step);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        statNumbers.forEach((el, i) => {
          setTimeout(() => animateCount(el), i * 200);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsContainer = document.querySelector('.about-stats');
  if (statsContainer) statsObserver.observe(statsContainer);
})();

// ===== ABOUT SECTION: Journey Card Staggered Reveal =====
(function () {
  const journeyCards = document.querySelectorAll('.journey-card');
  if (!journeyCards.length) return;

  journeyCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
  });

  const journeyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = entry.target.querySelectorAll('.journey-card');
        cards.forEach((card, i) => {
          setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 150);
        });
        journeyObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const grid = document.querySelector('.journey-grid');
  if (grid) journeyObserver.observe(grid);
})();

// ===== SKILLS SECTION: Animated Proficiency Bars =====
(function () {
  const skillFills = document.querySelectorAll('.skill-fill[data-width]');
  if (!skillFills.length) return;

  let animated = false;

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        skillFills.forEach((fill, i) => {
          setTimeout(() => {
            fill.style.width = fill.dataset.width + '%';
          }, i * 80);
        });
      }
    });
  }, { threshold: 0.2 });

  const bento = document.querySelector('.skills-bento');
  if (bento) skillObserver.observe(bento);
})();

// ===== SKILLS SECTION: Service Card Staggered Reveal =====
(function () {
  const serviceCards = document.querySelectorAll('.service-card');
  if (!serviceCards.length) return;

  serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
  });

  const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = entry.target.querySelectorAll('.service-card');
        cards.forEach((card, i) => {
          setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, i * 150);
        });
        serviceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  const row = document.querySelector('.services-row');
  if (row) serviceObserver.observe(row);
})();
