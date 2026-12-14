// === LOADER ===
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1500);
});

// === CUSTOM CURSOR ===
const dot = document.getElementById('cursorDot');
const outline = document.getElementById('cursorOutline');
let mouseX = 0, mouseY = 0, outX = 0, outY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = mouseX + 'px';
  dot.style.top = mouseY + 'px';
});

function animateCursor() {
  outX += (mouseX - outX) * 0.12;
  outY += (mouseY - outY) * 0.12;
  outline.style.left = outX + 'px';
  outline.style.top = outY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .menu-item, .gallery-item').forEach(el => {
  el.addEventListener('mouseenter', () => outline.classList.add('hover'));
  el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
});

// === NAV SCROLL ===
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// === BURGER MENU ===
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// === SCROLL REVEAL ===
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// === MENU DATA & TABS ===
const menuData = {
  coffee: [
    { name: 'Espresso', desc: 'Klasický double shot', price: '2.50€' },
    { name: 'Flat White', desc: 'Velvety smooth textúra', price: '3.80€' },
    { name: 'Cappuccino', desc: 'Perfektná pena', price: '3.50€' },
    { name: 'Matcha Latte', desc: 'Japonský ceremonial grade', price: '4.20€' },
    { name: 'Cold Brew', desc: '24h extrakcia, smooth', price: '3.90€' },
    { name: 'V60 Pour Over', desc: 'Single origin, hand drip', price: '4.50€' },
  ],
  drinks: [
    { name: 'Gin & Tonic', desc: 'Prémiový gin, Fever-Tree', price: '6.90€' },
    { name: 'Aperol Spritz', desc: 'Klasika na večer', price: '6.50€' },
    { name: 'Negroni', desc: 'Bold & balanced', price: '7.50€' },
    { name: 'Mojito', desc: 'Fresh mint, lime', price: '6.90€' },
    { name: 'Espresso Martini', desc: 'Kávový koktejl', price: '7.90€' },
    { name: 'NINO Signature', desc: 'Náš autorský mix', price: '8.50€' },
  ],
  food: [
    { name: 'Avocado Toast', desc: 'Poached egg, microgreens', price: '7.90€' },
    { name: 'Croissant', desc: 'Butter, čerstvý, teplý', price: '3.20€' },
    { name: 'Acai Bowl', desc: 'Granola, ovocie, med', price: '6.90€' },
    { name: 'Bruschetta', desc: 'Paradajky, bazalka, balzamik', price: '5.90€' },
    { name: 'Cheesecake', desc: 'Domáci, sezónne ovocie', price: '5.50€' },
    { name: 'Tapas Mix', desc: 'Výber 5 druhov', price: '9.90€' },
  ]
};

let activeCategory = 'coffee';
const menuGrid = document.getElementById('menuGrid');

function renderMenu(category) {
  const items = menuData[category];
  menuGrid.style.opacity = '0';
  menuGrid.style.transform = 'translateY(15px)';

  setTimeout(() => {
    menuGrid.innerHTML = items.map(item => `
      <div class="menu-item">
        <div class="menu-item-info">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
        <div class="menu-item-price">${item.price}</div>
      </div>
    `).join('');

    // Re-add hover listeners for cursor
    menuGrid.querySelectorAll('.menu-item').forEach(el => {
      el.addEventListener('mouseenter', () => outline.classList.add('hover'));
      el.addEventListener('mouseleave', () => outline.classList.remove('hover'));
    });

    menuGrid.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    menuGrid.style.opacity = '1';
    menuGrid.style.transform = 'translateY(0)';
  }, 250);
}

document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeCategory = tab.dataset.category;
    renderMenu(activeCategory);
  });
});

renderMenu('coffee');

// === PARALLAX HERO ===
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-bg');
  if (hero) {
    const scrolled = window.scrollY;
    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// === SMOOTH ANCHOR LINKS ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
