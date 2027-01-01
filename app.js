/* ==========================================================================
   متجر الأرقم — Storefront Interactivity (Vanilla JS)
   ========================================================================== */

const UNIT_PRICE = 105; // السعر الموحد لجميع الموديلات: 105د
const SIZES = ['52', '54', '56', '58', '60'];

const PRODUCTS = [
  {
    id: 'olive-classic',
    category: 'single',
    tag: 'الأكثر طلباً',
    title: 'قميص الأرقم — زيتي داكن',
    colorName: 'زيتي داكن',
    swatch: '#39392F',
    image: 'images/qamees-olive.jpg',
    alt: 'قميص الأرقم باللون الزيتي الداكن مع أزرار ذهبية مربعة وبطانة ياقة زرقاء',
    description: 'قماش فاخر باللون الزيتي الداكن مع أزرار مربعة ذهبية مرصّعة بالأسود وبطانة ياقة زرقاء ملكية.',
    price: UNIT_PRICE,
    defaultSize: '54',
    specs: {
      الخامة: 'قماش رجالي فاخر متين ومريح',
      الأزرار: 'أزرار مربعة معدنية باللون الذهبي والأسود',
      الياقة: 'ياقة واقفة مبطنة بالأزرق الملكي',
      المقاسات: '52 • 54 • 56 • 58',
    },
  },
  {
    id: 'bronze-warm',
    category: 'single',
    tag: 'لون جديد',
    title: 'قميص الأرقم — برونزي دافئ',
    colorName: 'برونزي دافئ',
    swatch: '#6A533E',
    image: 'images/qamees-bronze.jpg',
    alt: 'قميص الأرقم باللون البرونزي الدافئ مع أزرار ذهبية منقوشة',
    description: 'درجة برونزية دافئة ذات لمعان هادئ مع أزرار ذهبية مربعة منقوشة وتفصيل أنيق للجيب الصدري.',
    price: UNIT_PRICE,
    defaultSize: '52',
    specs: {
      الخامة: 'نسيج ناعم بمظهر كلاسيكي متوازن',
      الأزرار: 'أزرار مربعة ذهبية بنقش هندسي دقيق',
      الياقة: 'ياقة رسمية مبطنة بالأزرق الملكي',
      المقاسات: '52 • 54 • 56 • 58',
    },
  },
  {
    id: 'espresso-royal',
    category: 'single',
    tag: 'إصدار خاص',
    title: 'قميص الأرقم — بني شوكولاتة',
    colorName: 'بني شوكولاتة',
    swatch: '#3F2D27',
    image: 'images/qamees-espresso.jpg',
    alt: 'قميص الأرقم باللون البني الشوكولاتة الداكن مع أكمام مطوية وأزرار ذهبية',
    description: 'لون بني شوكولاتة عميق يجمع بين الوقار والفخامة، مع أزرار ذهبية متناسقة على الصدر والأكمام.',
    price: UNIT_PRICE,
    defaultSize: '54',
    specs: {
      الخامة: 'قماش متماسك مقاوم للتجعد اليومي',
      الأزرار: 'أزرار مربعة ذهبية متناسقة للصدر والأكمام',
      الياقة: 'ياقة واقفة ببطانة زرقاء ملكية',
      المقاسات: '52 • 54 • 56 • 58',
    },
  },
  {
    id: 'duo-browns',
    category: 'duo',
    tag: 'مقارنة الألوان',
    title: 'تشكيلة الدرجات البنية',
    colorName: 'شوكولاتة & برونزي',
    swatch: 'linear-gradient(135deg, #3F2D27 50%, #6A533E 50%)',
    image: 'images/qamees-duo-browns.jpg',
    alt: 'نموذجا قميص الأرقم باللونين البني الشوكولاتة والبرونزي الدافئ جنباً إلى جنب',
    description: 'معاينة مزدوجة تبرز الفرق بين البني الشوكولاتة الداكن والبرونزي الدافئ (سعر القطعة الواحدة 105د).',
    price: UNIT_PRICE,
    defaultSize: '54',
    specs: {
      الألوان: 'بني شوكولاتة داكن أو برونزي دافئ',
      السعر: '105د للقطعة الواحدة',
      التغليف: 'تقديم أنيق جاهز للإهداء أو الاستخدام الشخصي',
      المقاسات: '52 • 54 • 56 • 58',
    },
  },
  {
    id: 'duo-olive-sand',
    category: 'duo',
    tag: 'ثنائي مميز',
    title: 'تشكيلة الرملي والزيتي الداكن',
    colorName: 'بيج رملي & زيتي داكن',
    swatch: 'linear-gradient(135deg, #B5AFA3 50%, #39392F 50%)',
    image: 'images/qamees-duo-olive-sand.jpg',
    alt: 'نموذجا قميص الأرقم باللون البيج الرملي الفاتح والزيتي الداكن مع أزرار ذهبية',
    description: 'توازن رائع بين اللون البيج الرملي الفاتح والزيتي الداكن مع أزرار ذهبية فاخرة (سعر القطعة الواحدة 105د).',
    price: UNIT_PRICE,
    defaultSize: '54',
    specs: {
      الألوان: 'بيج رملي فاتح أو زيتي داكن',
      السعر: '105د للقطعة الواحدة',
      الأزرار: 'أزرار مربعة ذهبية مرصّعة بالأسود',
      المقاسات: '52 • 54 • 56 • 58',
    },
  },
];

const TUNISIAN_GOVERNORATES = [
  'تونس', 'أريانة', 'بن عروس', 'منوبة', 'نابل', 'زغوان', 'بنزرت',
  'باجة', 'جندوبة', 'الكاف', 'سليانة', 'سوسة', 'المنستير', 'المهدية',
  'صفاقس', 'القيروان', 'القصرين', 'سيدي بوزيد', 'قابس', 'مدنين',
  'تطاوين', 'قفصة', 'توزر', 'قبلي',
];

// State
let activeFilter = 'all';
let drawerMode = 'cart'; // 'cart' | 'checkout' | 'confirmed'
let lastOrderRef = '';
let selectedSizes = Object.fromEntries(PRODUCTS.map((p) => [p.id, p.defaultSize]));
let cart = loadCart();

function loadCart() {
  try {
    const saved = localStorage.getItem('alarqam_cart_v1');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('alarqam_cart_v1', JSON.stringify(cart));
  } catch {
    // Ignore storage errors
  }
}

function formatPrice(amount) {
  return `${amount}د`;
}

// DOM Refs
const productGrid = document.getElementById('product-grid');
const filterTabs = document.querySelectorAll('.filter-tab');
const cartCountEl = document.getElementById('cart-count');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartDrawerBody = document.getElementById('cart-drawer-body');
const cartDrawerFooter = document.getElementById('cart-drawer-footer');
const cartDrawerTitle = document.getElementById('cart-drawer-title');
const overlay = document.getElementById('overlay');
const quickViewModal = document.getElementById('quick-view-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.getElementById('close-modal-btn');
const toastEl = document.getElementById('toast');
const siteHeader = document.getElementById('site-header');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mainNav = document.getElementById('main-nav');

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// Render Products
function renderProducts() {
  const filtered = activeFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeFilter);

  productGrid.classList.toggle('showing-all', activeFilter === 'all');

  productGrid.innerHTML = filtered.map((product) => {
    const activeSize = selectedSizes[product.id] || product.defaultSize;
    return `
      <article class="product-card ${product.category === 'duo' ? 'is-duo' : ''}" data-product-id="${product.id}">
        <div class="product-media" data-action="quick-view" data-id="${product.id}" role="button" tabindex="0" aria-label="معاينة ${product.title}">
          <img src="${product.image}" alt="${product.alt}">
          <span class="tag-badge">${product.tag}</span>
          <span class="price-badge">${formatPrice(product.price)}</span>
          <span class="quick-view-hint">معاينة التفاصيل</span>
        </div>

        <div class="product-body">
          <div class="product-meta-row">
            <span class="color-label">
              <span class="color-swatch" style="background: ${product.swatch};"></span>
              ${product.colorName}
            </span>
          </div>

          <h3 class="product-title" data-action="quick-view" data-id="${product.id}">${product.title}</h3>
          <p class="product-desc">${product.description}</p>

          <div class="size-picker" aria-label="اختر المقاس">
            <span class="size-picker-label">المقاس:</span>
            ${SIZES.map((size) => `
              <button
                type="button"
                class="size-chip ${size === activeSize ? 'selected' : ''}"
                data-action="select-size"
                data-id="${product.id}"
                data-size="${size}"
                aria-pressed="${size === activeSize}"
              >${size}</button>
            `).join('')}
          </div>

          <div class="product-footer">
            <div class="product-price">
              ${formatPrice(product.price)}
              <span>شامل السعر الموحد</span>
            </div>
            <button
              type="button"
              class="btn btn-dark btn-sm"
              id="add-to-cart-${product.id}"
              data-action="add-to-cart"
              data-id="${product.id}"
            >أضف إلى السلة</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Cart Logic
function addToCart(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const chosenSize = size || selectedSizes[productId] || product.defaultSize;
  const key = `${productId}__${chosenSize}`;
  const existing = cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      title: product.title,
      colorName: product.colorName,
      image: product.image,
      size: chosenSize,
      price: product.price,
      qty: 1,
    });
  }

  saveCart();
  updateCartBadge(true);
  showToast(`تمت إضافة "${product.title}" (مقاس ${chosenSize}) إلى السلة`);
}

function updateItemQty(key, delta) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.key !== key);
  }
  saveCart();
  updateCartBadge(false);
  renderCartDrawer();
}

function removeItem(key) {
  cart = cart.filter((i) => i.key !== key);
  saveCart();
  updateCartBadge(false);
  renderCartDrawer();
}

function getCartTotals() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  return { count, subtotal };
}

function updateCartBadge(bump) {
  const { count } = getCartTotals();
  cartCountEl.textContent = String(count);
  if (bump) {
    cartCountEl.classList.remove('bump');
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('bump');
  }
}

// Render Cart Drawer
function renderCartDrawer() {
  const { count, subtotal } = getCartTotals();

  if (drawerMode === 'confirmed') {
    cartDrawerTitle.textContent = 'تم استلام طلبك';
    cartDrawerBody.innerHTML = `
      <div class="order-confirmation">
        <div class="order-confirm-badge" aria-hidden="true">✓</div>
        <h3 class="modal-title" style="font-size:1.6rem;">شكراً لطلبك من الأرقم</h3>
        <div class="order-confirm-ref">رقم الطلب: ${lastOrderRef}</div>
        <p style="color: var(--ink-secondary); font-size:0.94rem; line-height:1.8;">
          تم تسجيل طلبك بنجاح. سنتواصل معك هاتفياً لتأكيد المقاس وعنوان التوصيل قبل الإرسال. الدفع نقداً عند الاستلام.
        </p>
      </div>
    `;
    cartDrawerFooter.innerHTML = `
      <button type="button" class="btn btn-primary" style="width:100%;" id="continue-shopping-btn">العودة للتسوق</button>
    `;
    return;
  }

  if (cart.length === 0) {
    drawerMode = 'cart';
    cartDrawerTitle.textContent = 'سلة التسوق';
    cartDrawerBody.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-title">سلتك فارغة حالياً</div>
        <p style="font-size:0.92rem; margin-bottom:20px;">تصفح تشكيلة الأرقم واختر قميصك المفضل بسعر 105د.</p>
        <button type="button" class="btn btn-primary btn-sm" id="empty-browse-btn">تصفح الموديلات</button>
      </div>
    `;
    cartDrawerFooter.innerHTML = '';
    return;
  }

  if (drawerMode === 'checkout') {
    cartDrawerTitle.textContent = 'إتمام الطلب';
    cartDrawerBody.innerHTML = `
      <form class="checkout-form" id="checkout-form" novalidate>
        <div class="form-group">
          <label for="customer-name">الاسم الكامل</label>
          <input type="text" id="customer-name" name="name" placeholder="مثال: أحمد بن علي" required>
        </div>
        <div class="form-group">
          <label for="customer-phone">رقم الهاتف</label>
          <input type="tel" id="customer-phone" name="phone" placeholder="مثال: 20 123 456" required>
        </div>
        <div class="form-group">
          <label for="customer-gov">الولاية</label>
          <select id="customer-gov" name="governorate" required>
            <option value="">اختر الولاية...</option>
            ${TUNISIAN_GOVERNORATES.map((g) => `<option value="${g}">${g}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label for="customer-address">العنوان التفصيلي</label>
          <textarea id="customer-address" name="address" rows="2" placeholder="الشارع، الحي أو المعتمدية" required></textarea>
        </div>
        <p id="form-error" style="color:#B42318; font-size:0.84rem; display:none;"></p>
      </form>
    `;
    cartDrawerFooter.innerHTML = `
      <div class="summary-row">
        <span>عدد القطع</span>
        <span>${count}</span>
      </div>
      <div class="summary-row">
        <span>طريقة الدفع</span>
        <span>الدفع عند الاستلام</span>
      </div>
      <div class="summary-row total">
        <span>المجموع</span>
        <span>${formatPrice(subtotal)}</span>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%; margin-bottom:10px;" id="submit-order-btn">تأكيد الطلب الآن</button>
      <button type="button" class="btn btn-secondary btn-sm" style="width:100%;" id="back-to-cart-btn">العودة إلى السلة</button>
    `;
    return;
  }

  // Default: Cart items list
  cartDrawerTitle.textContent = `سلة التسوق (${count})`;
  cartDrawerBody.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.title}">
      <div>
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-meta">المقاس: ${item.size} • السعر: ${formatPrice(item.price)}</div>
        <div class="cart-item-controls">
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-action="qty-inc" data-key="${item.key}" aria-label="زيادة الكمية">+</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" class="qty-btn" data-action="qty-dec" data-key="${item.key}" aria-label="تقليل الكمية">−</button>
          </div>
          <button type="button" class="cart-remove-btn" data-action="remove-item" data-key="${item.key}">حذف</button>
        </div>
        <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
      </div>
    </div>
  `).join('');

  cartDrawerFooter.innerHTML = `
    <div class="summary-row">
      <span>المجموع الفرعي</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>الدفع</span>
      <span>عند الاستلام</span>
    </div>
    <div class="summary-row total">
      <span>الإجمالي</span>
      <span>${formatPrice(subtotal)}</span>
    </div>
    <button type="button" class="btn btn-primary" style="width:100%;" id="proceed-checkout-btn">متابعة إتمام الطلب</button>
  `;
}

// Overlay Helpers
function openCartDrawer() {
  closeQuickView(false);
  if (drawerMode === 'confirmed' && cart.length > 0) drawerMode = 'cart';
  renderCartDrawer();
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer(hideOverlay = true) {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  if (hideOverlay) {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const activeSize = selectedSizes[product.id] || product.defaultSize;

  modalBody.innerHTML = `
    <div class="modal-image-wrap">
      <img src="${product.image}" alt="${product.alt}">
    </div>
    <div class="modal-content">
      <span class="section-eyebrow" style="margin:0;">${product.tag} • ${product.colorName}</span>
      <h2 class="modal-title" id="modal-title">${product.title}</h2>
      <div class="modal-price">${formatPrice(product.price)}</div>
      <p style="font-size:0.94rem; color:var(--ink-secondary); line-height:1.75;">${product.description}</p>
      <ul class="modal-specs">
        ${Object.entries(product.specs).map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join('')}
      </ul>
      <div class="size-picker" style="margin-top:4px;">
        <span class="size-picker-label">اختر المقاس:</span>
        ${SIZES.map((size) => `
          <button
            type="button"
            class="size-chip ${size === activeSize ? 'selected' : ''}"
            data-action="modal-select-size"
            data-id="${product.id}"
            data-size="${size}"
          >${size}</button>
        `).join('')}
      </div>
      <button
        type="button"
        class="btn btn-primary"
        style="width:100%; margin-top:auto;"
        id="modal-add-cart-btn"
        data-action="modal-add-cart"
        data-id="${product.id}"
      >أضف إلى السلة — ${formatPrice(product.price)}</button>
    </div>
  `;

  closeCartDrawer(false);
  quickViewModal.classList.add('open');
  quickViewModal.setAttribute('aria-hidden', 'false');
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeQuickView(hideOverlay = true) {
  quickViewModal.classList.remove('open');
  quickViewModal.setAttribute('aria-hidden', 'true');
  if (hideOverlay) {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// Event Listeners
filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeFilter = tab.dataset.filter;
    filterTabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle('active', isActive);
      t.setAttribute('aria-selected', String(isActive));
    });
    renderProducts();
  });
});

productGrid.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const { action, id, size } = target.dataset;

  if (action === 'select-size') {
    selectedSizes[id] = size;
    const card = target.closest('.product-card');
    card.querySelectorAll('.size-chip').forEach((chip) => {
      const selected = chip.dataset.size === size;
      chip.classList.toggle('selected', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });
  } else if (action === 'add-to-cart') {
    addToCart(id, selectedSizes[id]);
  } else if (action === 'quick-view') {
    openQuickView(id);
  }
});

productGrid.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const media = e.target.closest('[data-action="quick-view"]');
    if (media) {
      e.preventDefault();
      openQuickView(media.dataset.id);
    }
  }
});

modalBody.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const { action, id, size } = target.dataset;

  if (action === 'modal-select-size') {
    selectedSizes[id] = size;
    modalBody.querySelectorAll('.size-chip').forEach((chip) => {
      chip.classList.toggle('selected', chip.dataset.size === size);
    });
    renderProducts();
  } else if (action === 'modal-add-cart') {
    addToCart(id, selectedSizes[id]);
    closeQuickView(true);
    openCartDrawer();
  }
});

cartDrawer.addEventListener('click', (e) => {
  const target = e.target.closest('button');
  if (!target) return;

  if (target.id === 'empty-browse-btn' || target.id === 'continue-shopping-btn') {
    drawerMode = 'cart';
    closeCartDrawer(true);
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (target.id === 'proceed-checkout-btn') {
    drawerMode = 'checkout';
    renderCartDrawer();
    return;
  }

  if (target.id === 'back-to-cart-btn') {
    drawerMode = 'cart';
    renderCartDrawer();
    return;
  }

  if (target.id === 'submit-order-btn') {
    const nameInput = document.getElementById('customer-name');
    const phoneInput = document.getElementById('customer-phone');
    const govInput = document.getElementById('customer-gov');
    const addressInput = document.getElementById('customer-address');
    const errEl = document.getElementById('form-error');

    if (!nameInput.value.trim() || !phoneInput.value.trim() || !govInput.value || !addressInput.value.trim()) {
      errEl.textContent = 'يرجى تعبئة جميع الحقول المطلوبة لتأكيد الطلب.';
      errEl.style.display = 'block';
      return;
    }

    lastOrderRef = `ARQ-${Math.floor(100000 + Math.random() * 900000)}`;
    cart = [];
    saveCart();
    updateCartBadge(false);
    drawerMode = 'confirmed';
    renderCartDrawer();
    showToast(`تم تأكيد طلبك بنجاح (${lastOrderRef})`);
    return;
  }

  const { action, key } = target.dataset;
  if (action === 'qty-inc') updateItemQty(key, 1);
  if (action === 'qty-dec') updateItemQty(key, -1);
  if (action === 'remove-item') removeItem(key);
});

openCartBtn.addEventListener('click', openCartDrawer);
closeCartBtn.addEventListener('click', () => closeCartDrawer(true));
closeModalBtn.addEventListener('click', () => closeQuickView(true));
overlay.addEventListener('click', () => {
  closeQuickView(false);
  closeCartDrawer(true);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeQuickView(false);
    closeCartDrawer(true);
  }
});

// Header Scroll State
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

// Mobile Navigation Toggle
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

mainNav.addEventListener('click', (e) => {
  if (e.target.closest('.nav-link')) {
    mainNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Initial Render
renderProducts();
updateCartBadge(false);
