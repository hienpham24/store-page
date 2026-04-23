(function () {
  'use strict';

  /* ── Config ──────────────────────────────────── */
  const API_URL = 'web-service/get-data.php';

  const CATEGORIES = {
    all:       { label: 'All Products' },
    notebooks: { label: 'Notebooks' },
    pens:      { label: 'Pens & Markers' },
    stickers:  { label: 'Stickers & Washi' },
  };

  /* ── State ───────────────────────────────────── */
  let currentFilter = 'all';
  let allProducts   = [];

  /* ── DOM refs ────────────────────────────────── */
  const grid    = document.getElementById('product-grid');
  const pills   = document.querySelectorAll('.pill');
  const ddItems = document.querySelectorAll('.dropdown-item[data-type]');

  /* ── clearGrid — must be at top level ────────── */
  function clearGrid() {
    grid.innerHTML = '';
  }

  /* ── Fetch products from PHP/DB ──────────────── */
  async function fetchProducts(type = 'all') {
    clearGrid();

    try {
      const url = type === 'all'
        ? API_URL
        : `${API_URL}?type=${encodeURIComponent(type)}`;

      const res  = await fetch(url);
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();

      allProducts = data;
      renderProducts(data);
    } catch (err) {
      console.error('Failed to load products:', err);
      renderFallback();
    }
  }

  /* ── Render product cards ────────────────────── */
  function renderProducts(products) {
    clearGrid();

    if (!products || products.length === 0) return;

    products.forEach((p, i) => {
      const card = buildCard(p, i);
      grid.appendChild(card);
    });
  }

  function buildCard(p, index) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${index * 0.05}s`;

    const cat   = CATEGORIES[p.prod_code] || {};
    const price = parseFloat(p.prod_price).toFixed(2);

    // Badge
    const badge = document.createElement('span');
    badge.className = 'badge-type';
    badge.textContent = cat.label || p.prod_code;

    // Image
    let media;
    if (p.prod_image) {
      media = document.createElement('img');
      media.src = p.prod_image;
      media.alt = p.prod_name;
      media.loading = 'lazy';
      media.onerror = function () {
        const ph = document.createElement('div');
        ph.className = 'img-placeholder';
        ph.textContent = '✨';
        this.parentNode.replaceChild(ph, this);
      };
    } else {
      media = document.createElement('div');
      media.className = 'img-placeholder';
      media.textContent = '✨';
    }

    // Card body
    const body    = document.createElement('div');
    body.className = 'card-body';

    const name    = document.createElement('p');
    name.className = 'prod-name';
    name.textContent = p.prod_name;

    const priceEl = document.createElement('p');
    priceEl.className = 'prod-price';
    priceEl.textContent = price;

    body.appendChild(name);
    body.appendChild(priceEl);
    card.appendChild(badge);
    card.appendChild(media);
    card.appendChild(body);

    return card;
  }

  /* ── Fallback when DB unavailable ───────────── */
  function renderFallback() {
    const fallbackProducts = [
      { prod_image:'', prod_code:'notebooks', prod_name:'Sakura Blossom Notebook',   prod_price:'12.99' },
      { prod_image:'', prod_code:'notebooks', prod_name:'Fluffy Cloud Journal',       prod_price:'9.99'  },
      { prod_image:'', prod_code:'notebooks', prod_name:'Strawberry Dreams Notebook', prod_price:'11.49' },
      { prod_image:'', prod_code:'notebooks', prod_name:'Twinkle Star Diary',         prod_price:'13.99' },
      { prod_image:'', prod_code:'notebooks', prod_name:'Happy Bunny Planner',        prod_price:'14.99' },
      { prod_image:'', prod_code:'notebooks', prod_name:'Crescent Moon Journal',      prod_price:'10.49' },
      { prod_image:'', prod_code:'pens', prod_name:'Pastel Gel Pen Set (10pc)',       prod_price:'7.99'  },
      { prod_image:'', prod_code:'pens', prod_name:'Glitter Fineliner Set (6pc)',     prod_price:'9.49'  },
      { prod_image:'', prod_code:'pens', prod_name:'Blush Brush Markers (8pc)',       prod_price:'11.99' },
      { prod_image:'', prod_code:'pens', prod_name:'Neon Pop Highlighters (5pc)',     prod_price:'6.99'  },
      { prod_image:'', prod_code:'pens', prod_name:'Sakura Ballpoint (3pc)',          prod_price:'4.99'  },
      { prod_image:'', prod_code:'pens', prod_name:'Cloud Blue Ink Pen',              prod_price:'3.49'  },
      { prod_image:'', prod_code:'stickers', prod_name:'Bunny Boo Sticker Sheet',    prod_price:'3.99'  },
      { prod_image:'', prod_code:'stickers', prod_name:'Kawaii Food Sticker Pack',   prod_price:'4.49'  },
      { prod_image:'', prod_code:'stickers', prod_name:'Floral Dream Washi Tape',    prod_price:'5.99'  },
      { prod_image:'', prod_code:'stickers', prod_name:'Pastel Space Sticker Set',   prod_price:'4.99'  },
      { prod_image:'', prod_code:'stickers', prod_name:'Animal Friends Sticker Roll',prod_price:'6.49'  },
      { prod_image:'', prod_code:'stickers', prod_name:'Heart Confetti Washi Tape',  prod_price:'5.49'  },
    ];

    allProducts = fallbackProducts;
    const filtered = currentFilter === 'all'
      ? fallbackProducts
      : fallbackProducts.filter(p => p.prod_code === currentFilter);
    renderProducts(filtered);
  }

  /* ── Filter ──────────────────────────────────── */
  function applyFilter(type) {
    currentFilter = type;
    updateActiveUI(type);

    if (allProducts.length > 0) {
      const filtered = type === 'all'
        ? allProducts
        : allProducts.filter(p => p.prod_code === type);
      renderProducts(filtered);
    } else {
      fetchProducts(type);
    }
  }

  function updateActiveUI(type) {
    pills.forEach(pill => {
      pill.classList.toggle('active', pill.dataset.type === type);
    });
    ddItems.forEach(item => {
      item.classList.toggle('active-filter', item.dataset.type === type);
    });

    const toggle = document.getElementById('product-dropdown');
    if (toggle) {
      const cat = CATEGORIES[type] || {};
      toggle.textContent = type === 'all'
        ? '🛍️ Select Product'
        : cat.label || type;
    }
  }

  /* ── Event listeners ─────────────────────────── */
  pills.forEach(pill => {
    pill.addEventListener('click', () => applyFilter(pill.dataset.type));
  });

  ddItems.forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      applyFilter(item.dataset.type);
    });
  });

  /* ── Init ────────────────────────────────────── */
  fetchProducts('all');

})();