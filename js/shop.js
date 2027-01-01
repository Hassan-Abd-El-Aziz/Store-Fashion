import { whatsappURL } from './whatsapp.js';
import { categories, products } from './products.js';
import { setTint } from './tints.js';
import { lang, t } from './translations.js';
import { readCart, addItem, updateItem, clearCart, maxQty, storageKey } from './cart.js';

const catalog = document.querySelector('#catalog');
const cart = document.querySelector('#cart');
const modal = document.createElement('dialog');
const amount = value => value.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-EG', {
  style: 'currency', currency: products[0]?.currency || 'EGP',
  currencyDisplay: 'code', minimumFractionDigits: 0, maximumFractionDigits: 2
});
const price = product => amount(product.price) + t(' · Demo price', ' · سعر تجريبي');
const sizeLabel = t('Size', 'المقاس');
const colorLabel = t('Color', 'اللون');
const views = ['front', 'side', 'back'];
const angles = [t('Front','الأمام'), t('Side','الجانب'), t('Back','الخلف')];
const viewCart = t('View cart','عرض السلة');
const stock = t('Sold out', 'نفدت الكمية');

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function button(text, onClick, className) {
  const node = el('button', className, text);
  node.type = 'button';
  node.addEventListener('click', onClick);
  return node;
}

function link(text, href, className) {
  const node = el('a', className, text);
  node.href = href;
  return node;
}

function photo(p, index = 0, color, lazy = false) {
  const img = el('img');
  img.width = img.height = 724;
  img.alt = [p.name[lang], color?.[lang], angles[index]].filter(Boolean).join(' — ');
  setTint(img, color);
  if (lazy) img.loading = 'lazy';
  img.onerror = () => img.replaceWith(el('span', 'missing-image', t('Image unavailable', 'الصورة غير متاحة')));
  img.src = (color?.images || p.images)[views[index]];
  return img;
}

function select(label, pairs, onChange) {
  const node = el('select');
  node.setAttribute('aria-label', label);
  pairs.forEach(([id, text]) => node.add(new Option(text, id)));
  node.onchange = onChange;
  return node;
}

function categoryLink(category) {
  const href = 'products.html?category=' + encodeURIComponent(category.id);
  return link(category[lang], href);
}

const shortcuts = document.querySelector('#category-links');
if (shortcuts) {
  for (const category of categories) {
    const piece = products.find(p => p.category === category.id);
    if (!piece) continue;
    const shortcut = categoryLink(category);
    const frame = el('span', 'shop-frame');
    const image = photo(piece, 0, piece.colors[0], true);
    image.alt = '';
    frame.append(image);
    shortcut.prepend(frame);
    shortcuts.append(shortcut);
  }
}

function renderCatalog() {
  const active = categories.find(c => c.id === new URLSearchParams(location.search).get('category'));
  const collection = active ? products.filter(p => p.category === active.id) : products;
  const navigation = el('nav', 'shop-categories');
  navigation.setAttribute('aria-label', t('Shop by category', 'تسوّق حسب القسم'));
  const all = link(t('All', 'الكل'), 'products.html');
  if (!active) all.setAttribute('aria-current', 'page');
  navigation.append(all);
  categories.forEach(category => {
    const item = categoryLink(category);
    if (category === active) item.setAttribute('aria-current', 'page');
    navigation.append(item);
  });
  const filters = el('form', 'shop-filters');
  const results = el('div', 'shop-results');
  const search = el('input');
  search.type = 'search';
  search.placeholder = t('Search collection', 'ابحث في المجموعة');
  search.setAttribute('aria-label', search.placeholder);
  search.oninput = refresh;
  const sizes = [...new Set(collection.flatMap(p => p.sizes))];
  const colors = new Map(collection.flatMap(p => p.colors.map(c => [c.id, c[lang]])));
  const size = select(sizeLabel, [['', t('All sizes','كل المقاسات')], ...sizes.map(s => [s,s])], refresh);
  const color = select(colorLabel, [['', t('All colors','كل الألوان')], ...colors], refresh);
  const sort = select(t('Sort by','ترتيب حسب'), [
    ['', t('Featured','مختارات')],
    ['asc', t('Price: low to high','السعر من الأقل للأعلى')],
    ['desc', t('Price: high to low','السعر من الأعلى للأقل')],
    ['name', t('Name','الاسم')]
  ], refresh);
  filters.onsubmit = e => { e.preventDefault(); refresh(); };
  filters.append(search, size, color, sort);
  const notice = el('div', 'shop-count');
  notice.role = 'status';
  const heading = document.querySelector('.rack-hero h1') ? 'h2' : 'h1';
  catalog.append(el(heading, 'catalog-heading', active?.[lang] ?? t('Collection','المجموعة')), navigation, filters, notice, results);
  refresh();

  function refresh() {
    const query = search.value.trim().toLowerCase();
    const found = collection.filter(p =>
      (!size.value || p.sizes.includes(size.value)) &&
      (!color.value || p.colors.some(c => c.id === color.value)) &&
      [p.name.en, p.name.ar, p.description[lang], categories.find(c => c.id === p.category)?.[lang] || '', ...p.colors.map(c => c[lang])]
        .some(value => value.toLowerCase().includes(query)));
    if (sort.value === 'name') found.sort((a,b) => a.name[lang].localeCompare(b.name[lang],lang));
    else if (sort.value) found.sort((a,b) => (a.price - b.price) * (sort.value === 'asc' ? 1 : -1));
    results.replaceChildren();
    notice.textContent = found.length ? t('Pieces shown · ', 'عدد القطع · ') + found.length +
      t(' — Sample images and colors', ' — الصور والألوان تجريبية') :
      t('No pieces match your search. Try a different name or reset your filters.', 'لا توجد نتائج. جرّب اسماً آخر أو امسح الفلاتر.');
    if (!found.length) {
      results.append(button(t('Reset filters','مسح الفلاتر'), () => {
        filters.reset();
        refresh();
        search.focus();
      }, 'cta'));
    }
    found.forEach((p,i) => {
      const selected = p.colors.find(c => c.id === color.value) ||
        p.colors.find(c => c[lang].toLowerCase().includes(query)) || p.colors[0];
      const card = button(null, () => openProduct(p, selected), 'shop-card');
      const frame = el('span', 'shop-frame');
      frame.append(photo(p, 0, selected, i > 2));
      const details = el('span', 'shop-info');
      const preview = el('span', 'shop-preview', t('Quick view  +','عرض سريع  +'));
      details.append(el('span', 'shop-name', p.name[lang]), el('span', '', p.inStock ? price(p) : stock));
      const dots = el('span', 'shop-palette');
      dots.setAttribute('aria-hidden', 'true');
      p.colors.forEach(c => {
        const dot = el('span', 'shop-swatch');
        dot.style.backgroundColor = c.swatch;
        dots.append(dot);
      });
      details.append(dots);
      if (found.length === 1) {
        card.classList.add('shop-solo');
        preview.className = 'cta';
        details.append(el('span', 'shop-copy', p.description[lang]), preview);
      } else frame.append(preview);
      card.append(frame, details);
      results.append(card);
    });
  }
}

function stepper(qty, change) {
  const group = el('div', 'stepper');
  const input = el('input');
  input.type = 'number';
  input.inputMode = 'numeric';
  input.min = 1;
  input.max = maxQty;
  input.value = qty;
  input.required = true;
  input.setAttribute('aria-label', t('Quantity','الكمية'));
  const minus = button('−', () => commit(qty - 1));
  const plus = button('+', () => commit(qty + 1));
  minus.setAttribute('aria-label',t('Decrease quantity','تقليل الكمية'));
  plus.setAttribute('aria-label',t('Increase quantity','زيادة الكمية'));
  function commit(n) {
    if (Number.isInteger(n) && n >= 1 && n <= maxQty && n !== qty) {
      qty = n;
      change(n);
    }
    input.value = qty;
    minus.disabled = qty <= 1;
    plus.disabled = qty >= maxQty;
  }
  commit(qty);
  input.onchange = () => commit(input.valueAsNumber);
  input.onkeydown = e => { if (e.key === 'Enter') input.blur(); };
  group.append(minus, input, plus);
  return group;
}

function gallery(product, color) {
  const container = el('div', 'shop-gallery');
  const frame = el('div','shop-stage');
  const controls = el('div','shop-angles');
  container.append(frame, controls);
  let available = [];
  let index = 0;
  function setColor(c) {
    const previous = available[index];
    color = c;
    available = views.map((_, i) => i).filter(i => (color.images || product.images)[views[i]]);
    controls.replaceChildren();
    if (available.length > 1) {
      available.forEach((angle, i) => controls.append(button(angles[angle], () => show(i))));
    }
    show(Math.max(0, available.indexOf(previous)));
  }
  function show(i) {
    index = (i + available.length) % available.length;
    Array.from(controls.children).forEach((b,j) => b.setAttribute('aria-pressed', j === index));
    const img = photo(product, available[index], color);
    frame.replaceChildren(img);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      window.gsap?.from(img, {rotationY: -18, opacity: 0.35, duration: 0.32});
  }
  let start;
  frame.onpointerdown = e => {
    if (available.length < 2) return;
    start = [e.clientX, e.clientY];
    frame.setPointerCapture(e.pointerId);
  };
  frame.onpointerup = e => {
    if (!start) return;
    const dx = e.clientX - start[0];
    if (Math.abs(dx) > Math.max(34, Math.abs(e.clientY - start[1])))
      show(index + (dx < 0 ? 1 : -1) * (lang === 'ar' ? -1 : 1));
    start = null;
  };
  frame.onpointercancel = () => { start = null; };
  setColor(color);
  return { container, setColor };
}

export function openProduct(p, firstColor = p.colors[0]) {
  const trigger = document.activeElement;
  const close = button('×', () => modal.close(), 'shop-close');
  close.setAttribute('aria-label', t('Close','إغلاق'));
  const body = el('div','shop-detail');
  const title = el('h2', 'shop-title', p.name[lang]);
  title.id = 'shop-title';
  const chosen = { id: p.id, color: firstColor.id, size: p.sizes[0], qty: 1 };
  const viewer = gallery(p, firstColor);
  const status = el('p','shop-status');
  status.role = 'status';
  const bag = link(viewCart, 'cart.html', 'shop-link');
  function reset() {
    status.textContent = '';
    bag.hidden = true;
  }
  reset();
  function choices(label, options, key) {
    const group = el('fieldset', 'shop-choices');
    const legend = el('legend', '', label);
    if (key === 'color') legend.textContent += ' · ' + firstColor[lang];
    group.append(legend);
    options.forEach(option => {
      const value = option.id ?? option;
      const choice = button(option[lang] || value, () => {
        chosen[key] = value;
        if (key === 'color') {
          viewer.setColor(option);
          legend.textContent = label + ' · ' + option[lang];
        }
        for (const b of group.querySelectorAll('button')) b.setAttribute('aria-pressed', b === choice);
        reset();
      });
      if (option.swatch) {
        const dot = el('span', 'shop-swatch');
        dot.style.backgroundColor = option.swatch;
        choice.className = 'color-choice';
        choice.title = option[lang];
        choice.setAttribute('aria-label', option[lang]);
        choice.replaceChildren(dot);
      }
      choice.setAttribute('aria-pressed', value === chosen[key]);
      group.append(choice);
    });
    return group;
  }
  const actions = el('div','shop-actions');
  const add = button(p.inStock ? t('Add to cart', 'أضف إلى السلة') : stock, () => {
    const added = addItem({...chosen});
    status.textContent = added ? t('Added to cart.', 'تمت الإضافة إلى السلة.') :
      t('Maximum 99 per size and color.', 'الحد الأقصى ٩٩ لكل مقاس ولون.');
    bag.hidden = false;
  }, 'cta');
  add.disabled = !p.inStock;
  actions.append(stepper(1, n => { chosen.qty = n; reset(); }), add);
  body.append(title, el('p', '', price(p)), el('p','shop-copy',p.description[lang]),
    choices(colorLabel,p.colors,'color'), choices(sizeLabel,p.sizes,'size'), actions, status, bag);
  const wrap = el('div','shop-wrap');
  wrap.append(viewer.container, body);
  modal.replaceChildren(close, wrap);
  modal.onclose = () => trigger?.focus({preventScroll: true});
  modal.showModal();
  modal.scrollTop = 0;
  close.focus();
}

function renderCart() {
  const rows = readCart();
  cart.replaceChildren(el('h1','', t('Shopping cart', 'سلة التسوق')));
  if (!rows.length) {
    cart.append(el('p','shop-empty', t('Your cart is empty.', 'سلة التسوق فارغة.')),
      link(t('Shop collection','تسوق المجموعة'), 'products.html', 'cta'));
    return;
  }
  const grid = el('div','cart-grid');
  const list = el('div','cart-lines');
  const summary = el('aside','cart-summary');
  const subtotal = el('span');
  const total = el('span');
  const checkout = el('a', 'cta', t('Order via WhatsApp','إتمام الطلب عبر واتساب'));
  checkout.target = '_blank';
  checkout.rel = 'noopener noreferrer';
  const message = el('p','shop-copy', t(
    'Demo prices. Review the message in WhatsApp and press Send to request your order.',
    'الأسعار تجريبية. راجع رسالة الطلب في واتساب واضغط على إرسال لطلب المنتجات.'
  ));
  function totals() {
    let sum = 0;
    const orderAmount = value => value.toLocaleString('ar-EG', {
      style: 'currency', currency: products[0]?.currency || 'EGP',
      currencyDisplay: 'symbol', minimumFractionDigits: 0, maximumFractionDigits: 2
    });
    const items = readCart().map((row, index) => {
      const product = products.find(p => p.id === row.id);
      const color = product.colors.find(c => c.id === row.color);
      const cost = product.price * row.qty;
      sum += cost;
      return [
        (index + 1) + '. ' + product.name.ar,
        'اللون: ' + color.ar + ' | المقاس: ' + row.size,
        'الكمية: ' + row.qty + ' | سعر الوحدة: ' + orderAmount(product.price),
        'إجمالي القطعة: ' + orderAmount(cost)
      ].join('\n');
    });
    subtotal.textContent = total.textContent = amount(sum);
    checkout.href = whatsappURL([
      'مرحبا',
      ...items,
      'إجمالي الطلب: ' + orderAmount(sum)
    ].join('\n\n'));
  }
  for (const row of rows) {
    const product = products.find(p => p.id === row.id);
    const color = product.colors.find(c => c.id === row.color);
    const line = el('article','cart-line');
    const detail = el('div');
    const cost = el('span','cart-price',amount(product.price * row.qty));
    const remove = button(t('Remove','حذف'), () => {
      const index = [...list.children].indexOf(line);
      updateItem(row, 0);
      renderCart();
      const remaining = cart.querySelectorAll('.cart-line button.shop-link');
      (remaining[index] || remaining[index-1] || cart.querySelector('a')).focus();
    },'shop-link');
    detail.append(el('h2','shop-name',product.name[lang]), el('p','',color[lang] + ' / ' + row.size),
      stepper(row.qty, n => {
        updateItem(row,n);
        cost.textContent = amount(product.price * n);
        totals();
      }));
    const end = el('div','cart-end');
    end.append(cost, remove);
    const thumbnail = el('div', 'cart-photo');
    thumbnail.append(photo(product,0,color));
    line.append(thumbnail,detail,end);
    list.append(line);
  }
  list.append(button(t('Clear cart','إفراغ السلة'), () => {
    clearCart();
    renderCart();
    cart.querySelector('a').focus();
  },'shop-link'));
  const subLine = el('p','cart-total',t('Subtotal','المجموع الفرعي'));
  subLine.append(subtotal);
  const totalLine = el('p','cart-total',t('Total','الإجمالي'));
  totalLine.append(total);
  totals();
  summary.append(subLine,totalLine,checkout,message);
  grid.append(list,summary);
  cart.append(grid);
}

export function initShop() {
  const badge = document.querySelector('#badge');
  function sync() {
    if (badge) badge.textContent = readCart().reduce((n,r) => n + r.qty, 0);
  }
  function refresh() {
    sync();
    if (cart) renderCart();
  }
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  window.addEventListener('storage', e => { if (!e.key || e.key === storageKey) refresh(); });
  window.addEventListener('cartchange', e => {
    sync();
    if (!e.detail.persisted && !document.querySelector('.shop-warning')) {
      const warning = el('p','shop-warning', t('Storage unavailable. Cart changes last only on this page.', 'التخزين غير متاح. تغييرات السلة مؤقتة لهذه الصفحة فقط.'));
      warning.role = 'alert';
      document.querySelector('main').prepend(warning);
    }
  });
  modal.className = 'shop-modal';
  modal.setAttribute('aria-labelledby','shop-title');
  modal.onclick = e => { if (e.target === modal) modal.close(); };
  modal.onkeydown = e => {
    if (e.key !== 'Tab') return;
    const controls = modal.querySelectorAll('button:enabled, input:enabled, a:not([hidden])');
    const first = controls[0], last = controls[controls.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  document.body.append(modal);
  if (catalog) renderCatalog();
  refresh();
}
