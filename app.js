const PRODUCTS = [
  { id:1, name:'Cargo Jogger', cat:'men', price:89, oldPrice:null, badge:'new', rating:4.8, reviews:42,
    img:'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80','https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80','https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80'],
    colors:['#1a1a1a','#4a5568','#8B7355'], sizes:['XS','S','M','L','XL'], disabledSizes:['XS'],
    desc:'Relaxed-fit cargo jogger with six pockets and adjustable cuffs. Made from 100% organic cotton.' },

  { id:2, name:'Oversized Hoodie', cat:'men', price:110, oldPrice:140, badge:'sale', rating:4.9, reviews:87,
    img:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80','https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=600&q=80','https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&q=80'],
    colors:['#2d2d2d','#c4a882','#e2e2e2'], sizes:['S','M','L','XL','XXL'], disabledSizes:[],
    desc:'Heavyweight 400gsm fleece hoodie. Kangaroo pocket, ribbed cuffs, dropped shoulders.' },

  { id:3, name:'Linen Wide-Leg', cat:'women', price:125, oldPrice:null, badge:null, rating:4.7, reviews:31,
    img:'https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80','https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80','https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80'],
    colors:['#e8ddd0','#a8b5c0','#2d2d2d'], sizes:['XS','S','M','L'], disabledSizes:[],
    desc:'Flowy wide-leg trousers in washed linen. High waist, side pockets, invisible zip.' },

  { id:4, name:'Cropped Blazer', cat:'women', price:195, oldPrice:240, badge:'sale', rating:4.6, reviews:22,
    img:'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80','https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&q=80','https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80'],
    colors:['#1a1a1a','#c8beb0','#8B7355'], sizes:['XS','S','M','L'], disabledSizes:['XS'],
    desc:'Structured cropped blazer with peak lapels. Fully lined, two-button closure.' },

  { id:5, name:'Leather Tote', cat:'accessories', price:165, oldPrice:null, badge:'new', rating:4.9, reviews:65,
    img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80','https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80','https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80'],
    colors:['#3d2b1f','#1a1a1a','#c4a882'], sizes:[], disabledSizes:[],
    desc:'Full-grain veg-tan leather tote. Interior zip pocket, magnetic snap closure, 38cm wide.' },

  { id:6, name:'Running Cap', cat:'accessories', price:45, oldPrice:null, badge:null, rating:4.5, reviews:19,
    img:'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80','https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=600&q=80','https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&q=80'],
    colors:['#1a1a1a','#ffffff','#ff3c3c','#2d4a2d'], sizes:['One Size'], disabledSizes:[],
    desc:'6-panel structured cap with curved brim, moisture-wicking sweatband, and adjustable strap.' },

  { id:7, name:'Merino Crew', cat:'men', price:98, oldPrice:null, badge:null, rating:4.7, reviews:54,
    img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80','https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80','https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'],
    colors:['#c4a882','#2d4a2d','#1a1a1a','#e2e2e2'], sizes:['XS','S','M','L','XL'], disabledSizes:[],
    desc:'Extra-fine 170gsm merino wool crewneck. Temperature-regulating, naturally odour-resistant.' },

  { id:8, name:'Slip Dress', cat:'women', price:140, oldPrice:175, badge:'sale', rating:4.8, reviews:38,
    img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80','https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80','https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80'],
    colors:['#c4b8a0','#1a1a1a','#8B7355'], sizes:['XS','S','M','L'], disabledSizes:[],
    desc:'Silk-satin slip dress with adjustable straps and a subtle cowl neck. Fully lined.' },

  { id:9, name:'Canvas Backpack', cat:'accessories', price:78, oldPrice:null, badge:null, rating:4.4, reviews:26,
    img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80','https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=80','https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&q=80'],
    colors:['#8B7355','#1a1a1a','#4a5568'], sizes:[], disabledSizes:[],
    desc:'16L waxed canvas backpack with leather trim. Padded 15" laptop sleeve, water-resistant.' },

  { id:10, name:'Tech Track Pant', cat:'men', price:115, oldPrice:null, badge:'new', rating:4.6, reviews:17,
    img:'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&q=80','https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80','https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=600&q=80'],
    colors:['#1a1a1a','#4a5568','#2d4a2d'], sizes:['S','M','L','XL'], disabledSizes:['XL'],
    desc:'Tapered track pants in recycled polyester with YKK zip pockets and elastic ankle cuffs.' },

  { id:11, name:'Linen Shirt Dress', cat:'women', price:155, oldPrice:null, badge:null, rating:4.7, reviews:29,
    img:'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80','https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80','https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&q=80'],
    colors:['#e8ddd0','#c4b8a0','#1a1a1a'], sizes:['XS','S','M','L','XL'], disabledSizes:[],
    desc:'Relaxed shirt dress in washed linen. Oversized collar, chest pockets, tie waist belt.' },

  { id:12, name:'Chunky Chain Necklace', cat:'accessories', price:52, oldPrice:65, badge:'sale', rating:4.3, reviews:11,
    img:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80',
    imgs:['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80','https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80','https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80'],
    colors:['#c4a85a','#b8b8b8'], sizes:[], disabledSizes:[],
    desc:'18K gold-plated chunky link chain. 50cm length with lobster clasp. Waterproof and tarnish-resistant.' },
];

/* STATE */
let cart = [], wishlist = [], activeProd = null, activeCat = 'all', maxPrice = 300, sortVal = '', qty = 1, selSize = null, selColor = 0, prevPage = 'home';

/* HELPERS */
const $ = id => document.getElementById(id);
const fmt = p => '$' + p;
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5-Math.round(r));

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.add('hidden'), 2400);
}

/* PAGES */
function showPage(id, filter) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  $(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id !== 'product') prevPage = id;
  if (id === 'home')     renderFeatured();
  if (id === 'shop')    { if (filter) activeCat = filter; renderShop(); }
  if (id === 'cart')     renderCart();
  if (id === 'wishlist') renderWishlist();
  updateBadges();
}

/* BADGES */
function updateBadges() {
  const ct = cart.reduce((s,i) => s+i.qty, 0);
  $('cCount').textContent = ct;
  $('cCount').className = ct > 0 ? 'count-badge' : 'count-badge hidden';
  $('wCount').textContent = wishlist.length;
  $('wCount').className = wishlist.length > 0 ? 'count-badge' : 'count-badge hidden';
}

/* PRODUCT CARD */
function buildCard(p) {
  const inWish = wishlist.includes(p.id);
  const d = document.createElement('div');
  d.className = 'p-card';
  d.innerHTML = `
    <div class="p-card-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      ${p.badge ? `<div class="p-badge ${p.badge==='sale'?'sale':''}">${p.badge==='sale'?'Sale':'New'}</div>` : ''}
      <div class="p-card-actions">
        <button class="p-action wish-btn ${inWish?'active':''}" title="Wishlist">${inWish?'♥':'♡'}</button>
        <button class="p-action add-btn" title="Quick Add">+</button>
      </div>
    </div>
    <div class="p-card-info">
      <div class="p-cat">${p.cat}</div>
      <div class="p-name">${p.name}</div>
      <div class="p-price">
        ${p.oldPrice ? `<span class="sale">${fmt(p.price)}</span><span class="old">${fmt(p.oldPrice)}</span>` : `<span>${fmt(p.price)}</span>`}
      </div>
      <div class="p-rating">${stars(p.rating)} ${p.rating} (${p.reviews})</div>
    </div>
  `;
  d.querySelector('.p-card-img').addEventListener('click', e => { if(e.target.closest('.p-card-actions')) return; openProduct(p.id); });
  d.querySelector('.p-name').addEventListener('click', () => openProduct(p.id));
  d.querySelector('.wish-btn').addEventListener('click', e => { e.stopPropagation(); toggleWish(p.id); });
  d.querySelector('.add-btn').addEventListener('click', e => { e.stopPropagation(); addToCart(p, null, 1); toast(`${p.name} added to cart`); });
  return d;
}

/* FEATURED */
function renderFeatured() {
  const g = $('featuredGrid'); g.innerHTML = '';
  PRODUCTS.filter(p => p.badge || p.rating >= 4.7).slice(0, 4).forEach(p => g.appendChild(buildCard(p)));
}

/* SHOP */
function renderShop() {
  syncCatBtns();
  let list = [...PRODUCTS];
  if (activeCat !== 'all') list = list.filter(p => p.cat === activeCat);
  list = list.filter(p => p.price <= maxPrice);
  const q = $('searchBox')?.value.toLowerCase();
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || p.cat.includes(q));
  if (sortVal === 'asc')    list.sort((a,b) => a.price - b.price);
  if (sortVal === 'desc')   list.sort((a,b) => b.price - a.price);
  if (sortVal === 'rating') list.sort((a,b) => b.rating - a.rating);
  const g = $('shopGrid'); g.innerHTML = '';
  list.forEach(p => g.appendChild(buildCard(p)));
  $('resultCount').textContent = `${list.length} product${list.length !== 1 ? 's' : ''}`;
}

function syncCatBtns() {
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.cat === activeCat);
  });
}

/* FILTER EVENTS */
document.querySelectorAll('.filter-btn').forEach(b => {
  b.addEventListener('click', () => { activeCat = b.dataset.cat; renderShop(); });
});
$('priceSlider').addEventListener('input', () => {
  maxPrice = +$('priceSlider').value;
  $('priceLabel').textContent = maxPrice >= 300 ? '$300+' : `$${maxPrice}`;
  renderShop();
});
$('sortBy').addEventListener('change', e => { sortVal = e.target.value; renderShop(); });
$('searchBox').addEventListener('input', () => renderShop());
$('clearBtn').addEventListener('click', () => {
  activeCat = 'all'; maxPrice = 300; sortVal = '';
  $('priceSlider').value = 300; $('priceLabel').textContent = '$300+';
  $('sortBy').value = '';
  renderShop();
});

/* PRODUCT DETAIL */
function openProduct(id) {
  activeProd = PRODUCTS.find(p => p.id === id);
  selSize = null; selColor = 0; qty = 1;
  renderDetail();
  showPage('product');
}

$('backBtn').addEventListener('click', () => showPage(prevPage));

function renderDetail() {
  const p = activeProd;
  const inWish = wishlist.includes(p.id);
  const content = $('productContent');
  content.innerHTML = `
    <div class="detail-grid">
      <div class="detail-imgs">
        <div class="detail-main-img">
          <img id="mainImg" src="${p.imgs[0]}" alt="${p.name}" />
        </div>
        <div class="detail-thumbs">
          ${p.imgs.map((img, i) => `<div class="thumb ${i===0?'active':''}" data-i="${i}"><img src="${img}" alt="" loading="lazy" /></div>`).join('')}
        </div>
      </div>
      <div class="detail-info">
        <div class="d-cat">${p.cat.toUpperCase()}</div>
        <h1 class="d-title">${p.name}</h1>
        <div class="d-rating">${stars(p.rating)} &nbsp;${p.rating} · ${p.reviews} reviews</div>
        <div class="d-price">
          ${p.oldPrice ? `<span style="color:#ff3c3c">${fmt(p.price)}</span> <span style="text-decoration:line-through;font-size:1.3rem;color:#888">${fmt(p.oldPrice)}</span>` : fmt(p.price)}
        </div>
        <p class="d-desc">${p.desc}</p>
        ${p.colors.length ? `
          <div class="d-label">Colour</div>
          <div class="color-row">
            ${p.colors.map((c,i) => `<div class="color-dot ${i===0?'active':''}" style="background:${c}" data-ci="${i}"></div>`).join('')}
          </div>` : ''}
        ${p.sizes.length ? `
          <div class="d-label">Size</div>
          <div class="size-row">
            ${p.sizes.map(s => `<button class="size-btn ${p.disabledSizes.includes(s)?'':''}${selSize===s?' active':''}" data-s="${s}" ${p.disabledSizes.includes(s)?'disabled':''}>${s}</button>`).join('')}
          </div>` : ''}
        <div class="qty-row">
          <div class="d-label" style="margin:0">Qty</div>
          <div class="qty-ctrl">
            <button id="qMinus">−</button>
            <span id="qVal">1</span>
            <button id="qPlus">+</button>
          </div>
        </div>
        <div class="d-btns">
          <button class="btn-block dark" id="addCartBtn">Add to Cart</button>
          <button class="btn-block outline" id="wishBtn">${inWish?'♥ Remove from Wishlist':'♡ Add to Wishlist'}</button>
        </div>
      </div>
    </div>
  `;

  // Thumbnails
  content.querySelectorAll('.thumb').forEach(t => {
    t.addEventListener('click', () => {
      content.querySelectorAll('.thumb').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      $('mainImg').src = p.imgs[+t.dataset.i];
    });
  });

  // Colors
  content.querySelectorAll('.color-dot').forEach(d => {
    d.addEventListener('click', () => {
      selColor = +d.dataset.ci;
      content.querySelectorAll('.color-dot').forEach(x => x.classList.remove('active'));
      d.classList.add('active');
    });
  });

  // Sizes
  content.querySelectorAll('.size-btn:not([disabled])').forEach(b => {
    b.addEventListener('click', () => {
      selSize = b.dataset.s;
      content.querySelectorAll('.size-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
    });
  });

  // Qty
  $('qMinus').addEventListener('click', () => { qty = Math.max(1, qty-1); $('qVal').textContent = qty; });
  $('qPlus').addEventListener('click',  () => { qty = Math.min(10, qty+1); $('qVal').textContent = qty; });

  // Cart
  $('addCartBtn').addEventListener('click', () => {
    if (p.sizes.length && !selSize) { toast('Please select a size'); return; }
    addToCart(p, selSize, qty);
    toast(`${p.name} added to cart`);
  });

  // Wishlist
  $('wishBtn').addEventListener('click', () => { toggleWish(p.id); renderDetail(); });
}

/* CART LOGIC */
function addToCart(product, size, q) {
  const key = `${product.id}-${size}`;
  const ex = cart.find(i => i.key === key);
  if (ex) ex.qty += q; else cart.push({ key, product, size, qty: q });
  updateBadges();
}

function removeFromCart(key) {
  cart = cart.filter(i => i.key !== key);
  renderCart(); updateBadges();
}

function changeQty(key, d) {
  const item = cart.find(i => i.key === key);
  if (item) item.qty = Math.max(1, item.qty + d);
  renderCart(); updateBadges();
}

function renderCart() {
  const wrap = $('cartItems'), summ = $('cartSummary');
  if (!cart.length) {
    wrap.innerHTML = `<div class="empty-msg">Your cart is empty. <button class="btn-link" onclick="showPage('shop')">Start shopping →</button></div>`;
    summ.innerHTML = '';
    return;
  }
  wrap.innerHTML = '';
  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-img"><img src="${item.product.img}" alt="${item.product.name}" /></div>
      <div>
        <div class="ci-name">${item.product.name}</div>
        <div class="ci-meta">${item.size ? 'Size: '+item.size+' · ' : ''}${fmt(item.product.price)}</div>
        <div class="ci-qty">
          <button data-key="${item.key}" data-d="-1">−</button>
          <span>${item.qty}</span>
          <button data-key="${item.key}" data-d="1">+</button>
        </div>
      </div>
      <div class="ci-right">
        <div class="ci-price">${fmt(item.product.price * item.qty)}</div>
        <button class="ci-remove" data-key="${item.key}">✕</button>
      </div>
    `;
    el.querySelectorAll('.ci-qty button').forEach(b => b.addEventListener('click', () => changeQty(b.dataset.key, +b.dataset.d)));
    el.querySelector('.ci-remove').addEventListener('click', e => removeFromCart(e.currentTarget.dataset.key));
    wrap.appendChild(el);
  });
  const sub = cart.reduce((s,i) => s + i.product.price * i.qty, 0);
  const ship = sub >= 100 ? 0 : 12;
  summ.innerHTML = `
    <div class="cs-title">Order Summary</div>
    <div class="cs-row"><span>Subtotal</span><span>${fmt(sub)}</span></div>
    <div class="cs-row"><span>Shipping</span><span>${ship ? fmt(ship) : 'Free'}</span></div>
    <div class="cs-row total"><span>Total</span><span>${fmt(sub + ship)}</span></div>
    <div class="promo-row">
      <input id="promoIn" placeholder="Promo code" />
      <button id="promoBtn">Apply</button>
    </div>
    <button class="btn-block dark" onclick="toast('Checkout coming soon! (demo)')">Checkout</button>
    <p class="cart-note">Free shipping on orders over $100 · Easy 30-day returns</p>
  `;
  $('promoBtn').addEventListener('click', () => toast($('promoIn').value.toUpperCase()==='DRIP20' ? '20% discount applied!' : 'Invalid code'));
}

/* WISHLIST */
function toggleWish(id) {
  if (wishlist.includes(id)) { wishlist = wishlist.filter(w => w !== id); toast('Removed from wishlist'); }
  else { wishlist.push(id); toast('Added to wishlist ♥'); }
  updateBadges();
}

function renderWishlist() {
  const g = $('wishGrid'); g.innerHTML = '';
  if (!wishlist.length) { g.innerHTML = `<div class="empty-msg" style="grid-column:1/-1">Your wishlist is empty.</div>`; return; }
  wishlist.forEach(id => { const p = PRODUCTS.find(x => x.id===id); if(p) g.appendChild(buildCard(p)); });
}

/* INIT */
renderFeatured();
updateBadges();