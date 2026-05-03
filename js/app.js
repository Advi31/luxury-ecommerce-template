/* Luxury Ecommerce Template — app.js
   All UI interactions: cart, notifications, scroll reveal, countdown. */

(function(){
  const $ = (s, p=document) => p.querySelector(s);
  const $$ = (s, p=document) => Array.from(p.querySelectorAll(s));
  const fmt = n => "$" + n.toLocaleString("en-US");

  /* ---------- Cart (localStorage demo only) ---------- */
  const CART_KEY = "luxury_template_cart";
  const loadCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } };
  const saveCart = c => localStorage.setItem(CART_KEY, JSON.stringify(c));
  let cart = loadCart();

  function cartCount(){ return cart.reduce((s,i)=>s+i.qty,0); }
  function cartTotal(){ return cart.reduce((s,i)=>s+i.qty*i.price,0); }

  function addToCart(product){
    const existing = cart.find(i => i.id === product.id);
    if (existing) existing.qty++;
    else cart.push({ id:product.id, name:product.name, price:product.price, image:product.image, qty:1 });
    saveCart(cart);
    renderCart();
    showToast(`Added “${product.name}” to bag`);
  }
  function removeFromCart(id){
    cart = cart.filter(i => i.id !== id);
    saveCart(cart); renderCart();
  }
  function setQty(id, delta){
    const it = cart.find(i=>i.id===id);
    if (!it) return;
    it.qty = Math.max(1, it.qty + delta);
    saveCart(cart); renderCart();
  }

  function renderCart(){
    $$('.cart-count').forEach(el=>{
      el.textContent = cartCount();
      el.style.display = cartCount() ? 'flex' : 'none';
    });
    const list = $('#cart-items');
    if (!list) return;
    if (!cart.length){
      list.innerHTML = `<div class="cart-empty">
        <p style="font-family:'Cormorant Garamond',serif;font-size:22px;color:var(--fg)">Your bag is empty</p>
        <p style="margin-top:8px">Discover objects of permanence.</p>
      </div>`;
    } else {
      list.innerHTML = cart.map(i => `
        <div class="cart-item">
          <img src="${i.image}" alt="${i.name}">
          <div class="cart-item-info">
            <h4>${i.name}</h4>
            <div class="muted" style="font-size:12px;margin-top:4px">${fmt(i.price)}</div>
            <div class="row">
              <div class="qty">
                <button data-act="dec" data-id="${i.id}" aria-label="Decrease">−</button>
                <span>${i.qty}</span>
                <button data-act="inc" data-id="${i.id}" aria-label="Increase">+</button>
              </div>
              <button data-act="rm" data-id="${i.id}" class="muted" style="font-size:12px;text-decoration:underline">Remove</button>
            </div>
          </div>
        </div>
      `).join('');
    }
    const totalEl = $('#cart-total');
    if (totalEl) totalEl.textContent = fmt(cartTotal());
    const checkoutBtn = $('#cart-checkout');
    if (checkoutBtn) checkoutBtn.disabled = !cart.length;
  }

  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const id = t.dataset.id, act = t.dataset.act;
    if (act === 'inc') setQty(id, +1);
    if (act === 'dec') setQty(id, -1);
    if (act === 'rm') removeFromCart(id);
  });

  /* ---------- Cart drawer ---------- */
  const drawer = $('#cart-drawer'), overlay = $('#cart-overlay');
  function openCart(){ drawer.classList.add('open'); overlay.classList.add('open'); }
  function closeCart(){ drawer.classList.remove('open'); overlay.classList.remove('open'); }
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
  if (overlay) overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

  /* ---------- Toast ---------- */
  let toastTimer;
  function showToast(msg){
    let el = $('#toast');
    if (!el){
      el = document.createElement('div');
      el.id = 'toast'; el.className = 'toast';
      document.body.appendChild(el);
    }
    el.innerHTML = `<span class="check">✓</span> ${msg}`;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>el.classList.remove('show'), 2400);
  }

  /* ---------- Product grid ---------- */
  function starRow(rating, count){
    const full = Math.round(rating);
    const stars = '★'.repeat(full) + '☆'.repeat(5-full);
    return `<div class="stars"><span class="s">${stars}</span><span>${rating.toFixed(1)} · ${count} reviews</span></div>`;
  }
  function productCardHTML(p, i){
    const rating = 4.6 + (i % 4) * 0.1;
    const reviews = 80 + i * 23;
    const low = p.stock <= 3;
    return `
      <article class="card reveal">
        <a class="card-media" href="product.html?id=${p.id}" aria-label="${p.name}">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          ${low ? `<span class="card-badge"><span class="pulse"></span>Only ${p.stock} left</span>` : ''}
          <button class="card-wish" aria-label="Wishlist" data-wish>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-4.35-9.5-9.5C.5 6.5 4 3 7.5 3 9.5 3 11 4 12 5.5 13 4 14.5 3 16.5 3 20 3 23.5 6.5 21.5 11.5 19 16.65 12 21 12 21z"/></svg>
          </button>
          <button class="card-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </a>
        <div class="card-info">
          <div>
            <div class="cat">${p.category}</div>
            <h3>${p.name}</h3>
            <div class="tag">${p.tagline}</div>
            ${starRow(rating, reviews)}
          </div>
          <div class="price">${fmt(p.price)}</div>
        </div>
      </article>
    `;
  }
  const grid = $('#product-grid');
  if (grid && window.PRODUCTS){
    grid.innerHTML = window.PRODUCTS.map(productCardHTML).join('');
    grid.addEventListener('click', e => {
      const addBtn = e.target.closest('[data-add]');
      if (addBtn){
        e.preventDefault();
        const p = window.PRODUCTS.find(x => x.id === addBtn.dataset.add);
        if (p) { addToCart(p); openCart(); }
        return;
      }
      const wish = e.target.closest('[data-wish]');
      if (wish){ e.preventDefault(); wish.classList.toggle('active'); }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));
  // re-observe dynamic children
  setTimeout(()=>$$('.reveal:not(.visible)').forEach(el=>io.observe(el)), 50);

  /* ---------- Live purchase notifications (fake) ---------- */
  const notif = $('#notif');
  if (notif && window.PRODUCTS && window.RECENT_BUYERS){
    let i = 0;
    const showNotif = () => {
      const buyer = window.RECENT_BUYERS[Math.floor(Math.random()*window.RECENT_BUYERS.length)];
      const product = window.PRODUCTS[Math.floor(Math.random()*window.PRODUCTS.length)];
      const mins = Math.floor(Math.random()*30)+2;
      notif.innerHTML = `
        <img src="${product.image}" alt="">
        <div>
          <div class="who">${buyer.name} from ${buyer.city}</div>
          <div class="what">just purchased ${product.name}</div>
          <div class="when">${mins} min ago</div>
        </div>`;
      notif.classList.add('show');
      setTimeout(()=>notif.classList.remove('show'), 4500);
      i++;
    };
    setTimeout(showNotif, 4000);
    setInterval(showNotif, 9000);
  }

  /* ---------- Countdown bar ---------- */
  const cd = $('#countdown-time');
  if (cd){
    const tick = () => {
      const now = new Date();
      const end = new Date(now); end.setHours(24,0,0,0);
      const ms = Math.max(0, end - now);
      const h = Math.floor(ms/3.6e6), m = Math.floor((ms%3.6e6)/6e4), s = Math.floor((ms%6e4)/1000);
      cd.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    };
    tick(); setInterval(tick, 1000);
  }
  const cdClose = $('#countdown-close');
  if (cdClose) cdClose.addEventListener('click', ()=> $('#countdown').remove());

  /* ---------- Floating buy now ---------- */
  const fb = $('#floating-buy');
  if (fb){
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) fb.classList.add('show');
      else fb.classList.remove('show');
    }, { passive:true });
    fb.addEventListener('click', () => {
      if (cartCount()) openCart();
      else document.getElementById('shop')?.scrollIntoView({ behavior:'smooth' });
    });
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menu-toggle'), navLinks = $('#nav-links');
  if (menuBtn && navLinks){
    menuBtn.addEventListener('click', ()=> navLinks.classList.toggle('mobile-open'));
  }

  /* ---------- Newsletter (UI only) ---------- */
  const nl = $('#newsletter');
  if (nl) nl.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Thank you — you are on the list.');
    nl.reset();
  });

  /* ---------- Product detail page ---------- */
  const pdpRoot = $('#pdp');
  if (pdpRoot && window.PRODUCTS){
    const id = new URLSearchParams(location.search).get('id') || window.PRODUCTS[0].id;
    const p = window.PRODUCTS.find(x => x.id === id) || window.PRODUCTS[0];
    const others = window.PRODUCTS.filter(x => x.id !== p.id);
    const gallery = [p.image, ...others.map(o=>o.image)];
    pdpRoot.innerHTML = `
      <div class="container pdp-grid">
        <div class="pdp-gallery">
          <div class="main"><img id="pdp-main" src="${p.image}" alt="${p.name}"></div>
          <div class="pdp-thumbs">
            ${gallery.map((src,i)=>`<button data-thumb="${src}" class="${i===0?'active':''}"><img src="${src}" alt=""></button>`).join('')}
          </div>
        </div>
        <div class="pdp-meta">
          <div class="eyebrow">${p.category}</div>
          <h1>${p.name}</h1>
          ${starRow(4.8, 142)}
          <div class="pdp-price">${fmt(p.price)}</div>
          <p class="pdp-desc">${p.description}</p>
          <div class="pdp-urgency"><span class="dot"></span> Only ${p.stock} pieces left · Selling fast</div>
          <div class="pdp-cta">
            <button class="btn btn-gold" id="pdp-add">Add to bag</button>
            <a href="index.html#shop" class="btn btn-ghost">Continue shopping</a>
          </div>
          <div class="pdp-features">
            <div class="pdp-feature"><h4>Why you'll love it</h4><p>Materials chosen for patina, weight, and quiet character.</p></div>
            <div class="pdp-feature"><h4>Crafted with precision</h4><p>Hand-finished by a single artisan in our Florence atelier.</p></div>
            <div class="pdp-feature"><h4>Limited edition</h4><p>Numbered, lifetime guaranteed, and never restocked.</p></div>
          </div>
        </div>
      </div>
    `;
    const main = $('#pdp-main');
    pdpRoot.addEventListener('click', e => {
      const t = e.target.closest('[data-thumb]');
      if (t){
        $$('.pdp-thumbs button').forEach(b=>b.classList.remove('active'));
        t.classList.add('active');
        main.src = t.dataset.thumb;
      }
    });
    $('#pdp-add').addEventListener('click', ()=>{ addToCart(p); openCart(); });
    document.title = `${p.name} — Maison Or`;
  }

  // Initial render
  renderCart();
})();
