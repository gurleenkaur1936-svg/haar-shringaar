/* =============================================
   HAAR SHRINGAAR — main.js
   ============================================= */

/* ── Smooth Scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ── Sticky Header ── */
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Hamburger Menu ── */
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  }));
}

/* ── Active Nav Link ── */
(function markActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === path || (path === 'index.html' && href === 'index.html') ||
      (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ── Universal Hero Slider ── */
(function heroCarousel() {
  const heroes = document.querySelectorAll('.hero, .page-hero');

  heroes.forEach(hero => {
    const slides = hero.querySelectorAll('.hero-slide');
    const dots = hero.querySelectorAll('.hero-dot');
    if (slides.length < 2) return;

    let current = 0;
    let timer;

    function goTo(idx) {
      slides[current].classList.remove('active');
      if (dots.length > 0) dots[current].classList.remove('active');

      current = (idx + slides.length) % slides.length;

      slides[current].classList.add('active');
      if (dots.length > 0) dots[current].classList.add('active');
    }

    function next() { goTo(current + 1); }

    // Auto-advance
    timer = setInterval(next, 5000);

    // Dots interaction
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        clearInterval(timer);
        goTo(parseInt(dot.dataset.slide));
        timer = setInterval(next, 5000);
      });
    });

    // Pause on tab hidden
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearInterval(timer);
      else { clearInterval(timer); timer = setInterval(next, 5000); }
    });
  });
})();

/* ── Inner Page Hero Rotation ── */

/* ── Inner Page Hero Rotation ── */
/* ── Inner Page Hero Rotation Disabled (Using static images) ── */
/* 
(function innerHeroRotation() {
  const hero = document.querySelector('.page-hero');
  if (!hero) return;
  const bgImages = [
    'images/sa.webp',
    'images/z.webp',
    'images/d.avif',
    'images/l.jpg'
  ];
  let current = 0;
  setInterval(() => {
    current = (current + 1) % bgImages.length;
    hero.style.backgroundImage = `linear-gradient(rgba(44,24,16,0.5), rgba(44,24,16,0.5)), url('${bgImages[current]}')`;
  }, 5000);
})();
*/

/* ── Scroll Reveal ── */
(function scrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.05 });
  els.forEach(el => io.observe(el));
})();

/* ── Testimonial Slider ── */
(function testimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const prev = document.querySelector('.t-prev');
  const next = document.querySelector('.t-next');
  if (!track) return;
  let pos = 0;
  const cardWidth = () => { const c = track.querySelector('.testimonial-card'); return c ? c.offsetWidth + 24 : 360; };

  function slide(dir) {
    const total = track.querySelectorAll('.testimonial-card').length;
    const max = Math.max(0, (total - visibleCount()) * cardWidth());
    pos = Math.max(0, Math.min(pos + dir * cardWidth(), max));
    track.style.transform = `translateX(-${pos}px)`;
    track.style.transition = 'transform 0.5s ease';
  }
  function visibleCount() { return window.innerWidth > 1024 ? 3 : window.innerWidth > 640 ? 2 : 1; }

  prev?.addEventListener('click', () => slide(-1));
  next?.addEventListener('click', () => slide(1));
})();

/* ── Product Filters ── */
(function productFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter || card.dataset.type === filter || card.dataset.occasion === filter) ? '' : 'none';
      });
    });
  });
})();

/* ── Cart System ── */
const cartStore = { items: JSON.parse(localStorage.getItem('hs-cart') || '[]') };

function saveCart() { localStorage.setItem('hs-cart', JSON.stringify(cartStore.items)); }

function updateCartUI() {
  const count = cartStore.items.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('visible', count > 0);
  });
  const itemsList = document.querySelector('.cart-items');
  const total = document.querySelector('.cart-total-amount');
  const empty = document.querySelector('.cart-empty');
  if (!itemsList) return;
  if (!cartStore.items.length) {
    itemsList.innerHTML = '<div class="cart-empty"><span style="font-size:2rem">🛍️</span><p>Your cart is empty</p></div>';
    if (total) total.textContent = '₹0';
    return;
  }
  itemsList.innerHTML = cartStore.items.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <h5>${item.name}</h5>
        <div class="style">${item.style} Style • Qty: ${item.qty}</div>
        <div class="price">${item.price}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${idx})">✕</button>
    </div>`).join('');
  if (total) {
    const sum = cartStore.items.reduce((s, i) => s + (parseInt(i.price.replace(/[^0-9]/g, '')) * i.qty), 0);
    total.textContent = '₹' + sum.toLocaleString('en-IN');
  }
}
window.removeFromCart = function (idx) { cartStore.items.splice(idx, 1); saveCart(); updateCartUI(); };

function addToCart(name, price, emoji, style) {
  const existing = cartStore.items.find(i => i.name === name && i.style === style);
  if (existing) { existing.qty++; } else { cartStore.items.push({ name, price, emoji, style, qty: 1 }); }
  saveCart(); updateCartUI(); showToast(`✨ ${name} added to cart!`);
}
window.addToCart = addToCart;

document.querySelectorAll('.cart-trigger').forEach(el => el.addEventListener('click', () => {
  document.querySelector('.cart-sidebar')?.classList.add('open');
  document.querySelector('.cart-overlay')?.classList.add('open');
}));
function closeCart() {
  document.querySelector('.cart-sidebar')?.classList.remove('open');
  document.querySelector('.cart-overlay')?.classList.remove('open');
}
document.querySelector('.cart-close')?.addEventListener('click', closeCart);
document.querySelector('.cart-overlay')?.addEventListener('click', closeCart);

updateCartUI();

/* ── Quick View Modal ── */
window.openQuickView = function (name, price, tradImg, modImg, desc, emoji) {
  const overlay = document.getElementById('quickViewModal');
  if (!overlay) return;
  overlay.querySelector('.modal-title').textContent = name;
  overlay.querySelector('.modal-price').textContent = price;
  overlay.querySelector('.modal-desc').textContent = desc;

  // Traditional Style View
  overlay.querySelector('.modal-traditional').innerHTML = tradImg.startsWith('images/')
    ? `<img src="${tradImg}" alt="${name} Traditional" style="width:100%;height:100%;object-fit:cover;border-radius:15px;" />`
    : `<div class="modal-img-placeholder ${tradImg}"><span style="font-size:2.5rem">${emoji}</span><span class="modal-img-label">Traditional</span></div>`;

  // Modern Style View
  overlay.querySelector('.modal-modern').innerHTML = modImg.startsWith('images/')
    ? `<img src="${modImg}" alt="${name} Modern" style="width:100%;height:100%;object-fit:cover;border-radius:15px;" />`
    : `<div class="modal-img-placeholder ${modImg}"><span style="font-size:2.5rem">${emoji}</span><span class="modal-img-label">Modern</span></div>`;

  overlay.querySelector('.modal-add').onclick = () => {
    const isModern = overlay.querySelector('.style-tag-btn.modern.active');
    addToCart(name, price, emoji, isModern ? 'Modern' : 'Traditional');
    closeModal();
  };
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
};
function closeModal() {
  document.getElementById('quickViewModal')?.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('quickViewModal')?.querySelector('.modal-close')?.addEventListener('click', closeModal);
document.getElementById('quickViewModal')?.addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });

/* ── Toast ── */
function showToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
window.showToast = showToast;

/* ── Parallax (optional) ── */
const heroSection = document.querySelector('.hero');
if (heroSection) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const slidesEl = heroSection.querySelector('.hero-slides');
    if (slidesEl) slidesEl.style.transform = `translateY(${scrolled * 0.25}px)`;
  });
}

/* ── Inspiration Lightbox ── */
document.querySelectorAll('.motif-card').forEach(card => {
  card.addEventListener('click', () => {
    const title = card.querySelector('.motif-card-overlay h4')?.textContent || '';
    const desc = card.querySelector('.motif-card-overlay p')?.textContent || '';
    const icon = card.querySelector('.motif-icon')?.textContent || '🌸';
    const box = document.getElementById('lightboxModal');
    if (!box) return;
    box.querySelector('.lb-icon').textContent = icon;
    box.querySelector('.lb-title').textContent = title;
    box.querySelector('.lb-desc').textContent = desc;
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
document.getElementById('lightboxModal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget || e.target.closest('.lb-close')) { document.getElementById('lightboxModal').classList.remove('open'); document.body.style.overflow = ''; }
});

/* ── Contact Form ── */
document.getElementById('contactForm')?.addEventListener('submit', e => {
  e.preventDefault();
  showToast('💌 Thank you! We\'ll be in touch soon.');
  e.target.reset();
});

/* ── Newsletter ── */
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    showToast('🌸 Welcome to the Haar Shringaar family!');
    form.reset();
  });
});

/* ── Number Counter Animation ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target || el.textContent);
  if (isNaN(target)) return;
  let start = 0; const dur = 1500;
  const step = target / (dur / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + (el.dataset.suffix || '+');
    if (start >= target) clearInterval(timer);
  }, 16);
}
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterIO.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll('[data-counter]').forEach(el => counterIO.observe(el));

/* ── Style Tag Toggle in Modal ── */
document.querySelectorAll('.style-tag-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.style-toggle-row')?.querySelectorAll('.style-tag-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

/* ── Blog Article Modal ── */
const blogArticles = {
  'jhumka-guide': {
    title: 'How to Style Jhumkas for Every Occasion',
    content: `
      <p>Jhumkas are more than just earrings; they are a rhythmic dance of gold and tradition. Originating from the ancient temple jewelry of South India and embraced by the royal courts of Punjab, the bell-shaped design has evolved into a versatile accessory for the modern woman.</p>
      <p><strong>Look 1: The Silk Heritage.</strong> Pair heavy gold-plated kundan jhumkas with a classic Banarasi or Phulkari dupatta. Keep your neck bare to let the earrings be the focal point. This is the ultimate wedding guest look that commands respect and admiration.</p>
      <p><strong>Look 2: The Boho Fusion.</strong> For a casual brunch, try miniaturized silver-toned jhumkas with an oversized white shirt and distressed denim. The contrast between masculine street-style and feminine ethnic accents creates a unique Gen Z vibe that feels both effortless and curated.</p>
      <p><strong>Look 3: Festive Minimalism.</strong> Pastel-toned enamel jhumkas are perfect for office Diwali parties or intimate family gatherings. They offer a pop of color without the weight, ensuring you stay comfortable while looking culturally connected.</p>
    `
  },
  'genz-styling': {
    title: 'Gen Z Meets Grandma’s Jewelry Box',
    content: `
      <p>The "Heirloom Remix" is a trend that isn’t going anywhere soon. We’re seeing a massive wave of young women digging into their family vaults to find that one perfect kundan choker or a pair of heavy meenakari bangles to wear with their oversized blazers and high-waisted trousers.</p>
      <p><strong>The Secret:</strong> It's all about the tension between the old and the new. A heavy bridal necklace worn over a plain white t-shirt and a leather jacket says: "I know my roots, but I define my current reality."</p>
      <p>Our design lead, Ramandeep, recommends starting with one bold piece. Don't over-accessorize. Let the heritage piece do the heavy lifting. If you’re wearing a maang tikka, maybe skip the earrings. If the bangles are stacked high, leave the rings at home. This "Minimalist Heritage" approach is exactly how we design our new Fusion collection.</p>
    `
  },
  'phulkari-history': {
    title: 'The History of Phulkari: A 500-Year Legacy',
    content: `
      <p>Phulkari, which literally translates to "flower work," is the soul of Punjabi textile art. Historically, a grandmother would start stitching a Phulkari dupatta the day a granddaughter was born, embedding years of prayers and love into every silk thread.</p>
      <p>The geometric patterns—triangles, squares, and diamonds—are not just decorative. They represent the fields, the domestic animals, and the cycles of life in rural Punjab. The vibrant colors (majenta, mustard, and deep red) were traditionally dyed using natural plant extracts.</p>
      <p>In our jewelry collection, we translate these geometric thread patterns into metallic etchings and enamel work, ensuring that the labor of love continues in a new, durable medium for the next generation.</p>
    `
  },
  'patiala-workshop': {
    title: 'Inside the Patiala Workshop: A Day with Ustad Harjinder',
    content: `
      <p>Entering Ustad Harjinder Singh’s workshop is like stepping into a sanctuary of silence and focus. Here, the air smells of refined gold foil and old wood. Harjinder, a master kundan setter with 45 years of experience, sits by a window that provides the perfect north light for delicate work.</p>
      <p>“Kundan isn’t just about setting stones,” he explains while guiding a piece of 24k gold foil into a silver frame. “It’s about the soul of the metal. If the pressure isn’t exactly right, the light won’t reflect correctly.”</p>
      <p>We watched as he spent three hours on a single leaf-shaped setting for a bridal choker. This level of dedication is why Haar Shringaar pieces take weeks to complete. In an age of fast fashion, this workshop remains a bastion of slow, meaningful craftsmanship where every hammer strike is an heirloom in the making.</p>
    `
  }
};

window.openBlogArticle = function (slug) {
  const article = blogArticles[slug];
  if (!article) return;
  const modal = document.getElementById('lightboxModal');
  const title = modal.querySelector('.lb-title');
  const desc = modal.querySelector('.lb-desc');
  const icon = modal.querySelector('.lb-icon');

  icon.innerHTML = '📖';
  title.innerText = article.title;
  desc.innerHTML = article.content;

  modal.classList.add('open');
};

/* ── Premium AI Chatbot ── */
(function initChatbot() {
  const chatHTML = `
    <div class="chat-widget-container">
      <button class="chat-widget-btn" aria-label="Open Chat">
        <img src="images/chaticon.png" alt="Haar Shringaar Logo" class="chat-widget-logo">
      </button>
      <div class="chat-widget-popup">
        <button class="chat-close-btn-outside" aria-label="Close Chat">✕</button>
        <div class="chat-popup-body" id="chat-popup-body">
          <!-- iframe injected here on open -->
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', chatHTML);

  const btn = document.querySelector('.chat-widget-btn');
  const popup = document.querySelector('.chat-widget-popup');
  const closeBtn = document.querySelector('.chat-close-btn-outside');
  const body = document.getElementById('chat-popup-body');
  let iframeLoaded = false;

  btn.addEventListener('click', () => {
    popup.classList.add('open');
    btn.classList.add('hidden');
    if (!iframeLoaded) {
      body.innerHTML = `<iframe
        src="https://www.chatbase.co/chatbot-iframe/KEsyaxpYXl9D1U2TLF7Fj"
        width="100%"
        height="100%"
        frameborder="0"
        allow="microphone">
      </iframe>`;
      iframeLoaded = true;
    }
  });

  closeBtn.addEventListener('click', () => {
    popup.classList.remove('open');
    btn.classList.remove('hidden');
  });
})();
