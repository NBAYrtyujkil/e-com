// Shared app logic for TechShop TN

const STORAGE_KEYS = {
  PRODUCTS: 'techshop_products',
  ORDERS: 'techshop_orders',
  CART: 'techshop_cart',
  SEEDED: 'techshop_seeded_v1',
};

function safeParse(json, fallback) {
  try {
    return json ? JSON.parse(json) : fallback;
  } catch {
    return fallback;
  }
}

function getCart() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.CART), []);
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  updateCartBadge();
}

function getProducts() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.PRODUCTS), []);
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function getOrders() {
  return safeParse(localStorage.getItem(STORAGE_KEYS.ORDERS), []);
}

function saveOrders(orders) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

function seedDemoDataIfNeeded() {
  if (localStorage.getItem(STORAGE_KEYS.SEEDED)) return;

  const products = [
    {
      id: 'p1',
      name: 'iPhone 15 Pro',
      brand: 'Apple',
      category: 'phones',
      price: 4299,
      oldPrice: 4599,
      rating: 4.8,
      badge: 'new',
      stock: 12,
      inStock: true,
      gradient: 'linear-gradient(135deg,#1f2937,#4f8ef7,#0f172a)',
    },
    {
      id: 'p2',
      name: 'Samsung Galaxy S24',
      brand: 'Samsung',
      category: 'phones',
      price: 3199,
      oldPrice: 3499,
      rating: 4.7,
      badge: 'bestseller',
      stock: 20,
      inStock: true,
      gradient: 'linear-gradient(135deg,#020617,#22d3ee,#4f8ef7)',
    },
    {
      id: 'p3',
      name: 'Laptop HP Pavilion',
      brand: 'HP',
      category: 'laptops',
      price: 2499,
      oldPrice: 2799,
      rating: 4.5,
      badge: 'sale',
      stock: 8,
      inStock: true,
      gradient: 'linear-gradient(135deg,#0f172a,#22c55e,#4f46e5)',
    },
    {
      id: 'p4',
      name: 'MacBook Air M2',
      brand: 'Apple',
      category: 'laptops',
      price: 5999,
      oldPrice: 6399,
      rating: 4.9,
      badge: 'bestseller',
      stock: 5,
      inStock: true,
      gradient: 'linear-gradient(135deg,#020617,#4f46e5,#f97316)',
    },
    {
      id: 'p5',
      name: 'TV Samsung 55\" 4K',
      brand: 'Samsung',
      category: 'tvs',
      price: 1899,
      oldPrice: 2199,
      rating: 4.6,
      badge: 'sale',
      stock: 10,
      inStock: true,
      gradient: 'linear-gradient(135deg,#020617,#4b5563,#22d3ee)',
    },
    {
      id: 'p6',
      name: 'AirPods Pro',
      brand: 'Apple',
      category: 'accessories',
      price: 699,
      oldPrice: 799,
      rating: 4.7,
      badge: 'new',
      stock: 18,
      inStock: true,
      gradient: 'linear-gradient(135deg,#020617,#f97316,#facc15)',
    },
    {
      id: 'p7',
      name: 'Xiaomi Redmi Note 13',
      brand: 'Xiaomi',
      category: 'phones',
      price: 899,
      oldPrice: 999,
      rating: 4.4,
      badge: 'sale',
      stock: 30,
      inStock: true,
      gradient: 'linear-gradient(135deg,#020617,#22c55e,#22d3ee)',
    },
    {
      id: 'p8',
      name: 'Gaming Mouse',
      brand: 'Logitech',
      category: 'gaming',
      price: 129,
      oldPrice: 159,
      rating: 4.3,
      badge: 'bestseller',
      stock: 25,
      inStock: true,
      gradient: 'linear-gradient(135deg,#020617,#4b5563,#4f46e5)',
    },
    {
      id: 'p9',
      name: 'LG Monitor 27\"',
      brand: 'LG',
      category: 'tvs',
      price: 1299,
      oldPrice: 1399,
      rating: 4.5,
      badge: 'new',
      stock: 7,
      inStock: true,
      gradient: 'linear-gradient(135deg,#020617,#0ea5e9,#4f46e5)',
    },
    {
      id: 'p10',
      name: 'PS5 Controller',
      brand: 'Sony',
      category: 'gaming',
      price: 349,
      oldPrice: 399,
      rating: 4.6,
      badge: 'bestseller',
      stock: 14,
      inStock: true,
      gradient: 'linear-gradient(135deg,#020617,#fb7185,#4f46e5)',
    },
  ];

  const demoOrders = [
    {
      id: 'TN-2024-001',
      customerName: 'أحمد بن علي',
      phone: '21620000001',
      wilaya: 'تونس',
      address: 'شارع الحبيب بورقيبة',
      total: 4898,
      status: 'shipping',
      createdAt: '2024-03-01T10:15:00',
      eta: '2024-03-03',
      items: [
        { productId: 'p1', name: 'iPhone 15 Pro', qty: 1, price: 4299 },
        { productId: 'p8', name: 'Gaming Mouse', qty: 1, price: 129 },
      ],
      timeline: [
        { code: 'placed', label: 'تم استلام الطلب', at: '2024-03-01 10:15' },
        { code: 'paid', label: 'تم تأكيد الدفع', at: '2024-03-01 10:20' },
        { code: 'preparing', label: 'قيد التحضير', at: '2024-03-01 14:00' },
        { code: 'shipping', label: 'في الطريق إليك', at: '2024-03-02 09:30' },
        { code: 'delivered', label: 'تم التوصيل', at: '' },
      ],
    },
    {
      id: 'TN-2024-002',
      customerName: 'سارة بن حسن',
      phone: '21620000002',
      wilaya: 'صفاقس',
      address: 'حي الغابة',
      total: 3199,
      status: 'preparing',
      createdAt: '2024-03-02T12:30:00',
      eta: '2024-03-04',
      items: [{ productId: 'p2', name: 'Samsung Galaxy S24', qty: 1, price: 3199 }],
      timeline: [],
    },
    {
      id: 'TN-2024-003',
      customerName: 'محمد الطرابلسي',
      phone: '21620000003',
      wilaya: 'سوسة',
      address: 'القلعة الكبرى',
      total: 1899,
      status: 'completed',
      createdAt: '2024-02-26T09:00:00',
      eta: '2024-02-28',
      items: [{ productId: 'p5', name: 'TV Samsung 55\" 4K', qty: 1, price: 1899 }],
      timeline: [],
    },
    {
      id: 'TN-2024-004',
      customerName: 'ليلى بن إبراهيم',
      phone: '21620000004',
      wilaya: 'نابل',
      address: 'دار علوش',
      total: 6698,
      status: 'pending',
      createdAt: '2024-03-03T16:45:00',
      eta: '2024-03-06',
      items: [
        { productId: 'p4', name: 'MacBook Air M2', qty: 1, price: 5999 },
        { productId: 'p6', name: 'AirPods Pro', qty: 1, price: 699 },
      ],
      timeline: [],
    },
    {
      id: 'TN-2024-005',
      customerName: 'خالد الشريف',
      phone: '21620000005',
      wilaya: 'بنزرت',
      address: 'منزل جميل',
      total: 2248,
      status: 'cancelled',
      createdAt: '2024-02-20T11:20:00',
      eta: '2024-02-23',
      items: [
        { productId: 'p7', name: 'Xiaomi Redmi Note 13', qty: 2, price: 899 },
        { productId: 'p10', name: 'PS5 Controller', qty: 1, price: 349 },
      ],
      timeline: [],
    },
  ];

  saveProducts(products);
  saveOrders(demoOrders);
  if (!localStorage.getItem(STORAGE_KEYS.CART)) {
    saveCart([]);
  }

  localStorage.setItem(STORAGE_KEYS.SEEDED, '1');
}

function formatPriceDT(value) {
  return `${value.toLocaleString('fr-TN')} DT`;
}

function updateCartBadge() {
  const badgeEls = document.querySelectorAll('[data-cart-badge]');
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badgeEls.forEach((el) => {
    el.textContent = totalQty > 9 ? '9+' : String(totalQty);
    el.style.display = totalQty > 0 ? 'flex' : 'none';
  });
}

function addToCart(productId, qty = 1) {
  const products = getProducts();
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      productId,
      name: product.name,
      price: product.price,
      qty,
      brand: product.brand,
    });
  }
  saveCart(cart);
  showToast(`تمت إضافة <strong>${product.name}</strong> إلى السلة ✅`);
}

function showToast(messageHtml) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-message">
      <span>🔔</span>
      <span>${messageHtml}</span>
    </div>
    <button class="toast-close" aria-label="إغلاق">×</button>
  `;

  container.appendChild(toast);

  const close = () => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 200);
  };

  toast.querySelector('.toast-close').addEventListener('click', close);
  setTimeout(close, 3200);
}

function handleNavMobile() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const mobile = document.querySelector('[data-nav-mobile]');
  if (!toggle || !mobile) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.classList.toggle('open');
    mobile.classList.toggle('open', isOpen);
  });
}

function handleBackToTop() {
  const btn = document.querySelector('[data-back-to-top]');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY || window.pageYOffset;
    btn.classList.toggle('visible', y > 220);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function hideInitialLoader() {
  const overlay = document.querySelector('[data-loading-overlay]');
  if (!overlay) return;
  requestAnimationFrame(() => {
    overlay.classList.add('hidden');
  });
}

function attachGlobalAddToCart() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (!btn) return;
    e.preventDefault();
    const id = btn.getAttribute('data-add-to-cart');
    const qtyAttr = btn.getAttribute('data-qty');
    const qty = qtyAttr ? parseInt(qtyAttr, 10) || 1 : 1;
    addToCart(id, qty);
  });
}

function attachLinkLoading() {
  const overlay = document.querySelector('[data-loading-overlay]');
  if (!overlay) return;
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (!href.endsWith('.html')) return;
    if (href.startsWith('#')) return;
    overlay.classList.remove('hidden');
  });
}

function initShared() {
  seedDemoDataIfNeeded();
  updateCartBadge();
  handleNavMobile();
  handleBackToTop();
  attachGlobalAddToCart();
  attachLinkLoading();
  hideInitialLoader();
}

document.addEventListener('DOMContentLoaded', initShared);

