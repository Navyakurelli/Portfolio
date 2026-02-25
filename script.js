/* ============================================
   NAVYA PORTFOLIO — script.js
   ============================================ */

/* --- LOADER --- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
  }, 900);
});

/* --- CUSTOM CURSOR --- */
const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

// Move dot cursor instantly
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Animate ring with lerp for smooth lag
function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Cursor hover effect on interactive elements
document.querySelectorAll('a, button, .exp-row, .proj-card, .chip').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '6px';
    cursor.style.height = '6px';
    cursorRing.style.width       = '52px';
    cursorRing.style.height      = '52px';
    cursorRing.style.borderColor = 'var(--green)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '10px';
    cursor.style.height = '10px';
    cursorRing.style.width       = '36px';
    cursorRing.style.height      = '36px';
    cursorRing.style.borderColor = 'var(--black)';
  });
});

/* --- SCROLL REVEAL --- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* --- EXPERIENCE ACCORDION --- */
// Click a row to expand details; click again (or another row) to close
function toggleExp(row) {
  const wasActive = row.classList.contains('active');
  // Close all rows
  document.querySelectorAll('.exp-row').forEach(r => r.classList.remove('active'));
  // Open clicked row if it wasn't already open
  if (!wasActive) {
    row.classList.add('active');
  }
}

/* --- ACTIVE NAV LINK ON SCROLL --- */
const sections = document.querySelectorAll('section[id], div.hero');
const navLinks  = document.querySelectorAll('.nav-menu a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id || 'hero';
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--green)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => navObserver.observe(section));
