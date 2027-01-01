import { products } from './products.js';

export const storageKey = 'hassan.cart.v1';
export const maxQty = 99;
let memory = null;

function validQty(n) {
  return Number.isInteger(n) && n >= 1 && n <= maxQty;
}

function matches(a, b) {
  return a.id === b.id && a.size === b.size && a.color === b.color;
}

export function readCart() {
  let rows;
  try {
    rows = memory ?? JSON.parse(localStorage.getItem(storageKey));
  } catch {
    return [];
  }
  if (!Array.isArray(rows)) return [];
  const result = [];
  for (const row of rows) {
    if (!validQty(row?.qty)) continue;
    const product = products.find(p => p.id === row.id);
    if (!product?.inStock || !product.sizes.includes(row.size) ||
        !product.colors.some(c => c.id === row.color) ||
        result.some(item => matches(item, row))) continue;
    result.push({ id: row.id, size: row.size, color: row.color, qty: row.qty });
  }
  return result;
}

function save(rows) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(rows));
    memory = null;
  } catch {
    memory = rows;
  }
  window.dispatchEvent(new CustomEvent('cartchange', { detail: { persisted: !memory } }));
}

export function addItem(item) {
  const rows = readCart();
  const row = rows.find(r => matches(r, item));
  if (!validQty(item.qty) || !validQty(item.qty + (row?.qty ?? 0))) return false;
  if (row) row.qty += item.qty;
  else rows.push(item);
  save(rows);
  return true;
}

export function updateItem(item, qty) {
  const rows = readCart();
  const row = rows.find(r => matches(r, item));
  if (!row) return;
  if (qty === 0) save(rows.filter(r => r !== row));
  else if (validQty(qty)) {
    row.qty = qty;
    save(rows);
  }
}

export function clearCart() {
  save([]);
}
