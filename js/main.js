import { localize, switchLanguage, t } from './translations.js'
import { products } from './products.js'
import { initShop, openProduct } from './shop.js'
import { initRack } from './animations.js'
import { whatsappURL } from './whatsapp.js'

localize()
const page = document.body.dataset.page
const pages = {
  index: t('Home','الرئيسية'),
  products: t('Shop','المتجر'),
  about: t('About','من نحن'),
  contact: t('Contact','تواصل معنا')
}
const links = Object.entries(pages).map(([key, label]) =>
  `<a href="${key}.html" ${page === key ? 'aria-current="page"' : ''}>${label}</a>`
).join('')
const logo = '<a class="logo" href="index.html" lang="en">HASSAN</a>'
document.querySelector('.site-header').innerHTML = `
  <button id="menu" aria-expanded="false" aria-controls="nav" aria-label="${t('Menu','القائمة')}">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 8h22M1 16h22"/></svg>
  </button>
  <nav id="nav" aria-label="${t('Primary','الرئيسية')}">${links}</nav>
  ${logo}
  <div class="utilities">
    <button id="language" lang="${t('ar','en')}">${t('العربية','English')}</button>
    <a class="bag" href="cart.html" ${page === 'cart' ? 'aria-current="page"' : ''}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16l1 15H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3"/></svg>
      <span class="bag-label">${t('Cart','السلة')}</span> (<span id="badge" aria-live="polite">0</span>)
    </a>
  </div>`
document.querySelector('.site-footer').innerHTML = `
  ${logo}
  <nav aria-label="${t('Footer','أسفل الصفحة')}">${links}</nav>
  <a href="#top">${t('Back to top','أعلى الصفحة')} ↑</a>`
document.querySelector('#language').onclick = switchLanguage
const whatsapp = document.createElement('a')
whatsapp.className = 'whatsapp'
whatsapp.href = whatsappURL()
whatsapp.target = '_blank'
whatsapp.rel = 'noopener noreferrer'
whatsapp.title = t('Chat on WhatsApp (opens in a new tab)', 'تواصل معنا عبر واتساب (يفتح في علامة تبويب جديدة)')
whatsapp.setAttribute('aria-label', whatsapp.title)
whatsapp.innerHTML = `<svg viewBox="0 0 32 32" aria-hidden="true">
  <path fill="none" stroke="currentColor" stroke-width="2.2" d="M5 22.5a12.7 12.7 0 1 1 4.8 4.6L3 29z"/>
  <path fill="currentColor" d="M10 9.2c.5-.5 1-.5 1.9-.5.5 0 .8.1 1.1.8l1.4 3.3c.2.5 0 .9-.4 1.3l-1 1.2c-.2.3-.1.5 0 .8a10.1 10.1 0 0 0 4.9 4.1c.4.2.7.1.9-.2l1.4-1.7c.3-.4.7-.4 1.1-.2l3.1 1.5c.4.2.6.4.5.9-.2 1.9-1.7 3.4-4.2 3.4-4.7-.3-11.8-6.1-12.2-11.1-.1-1.5.6-2.8 1.5-3.6Z"/>
</svg>`
document.body.append(whatsapp)
const menu = document.querySelector('#menu')
const setMenu = open => menu.setAttribute('aria-expanded', String(open))
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
for (const type of ['pointerdown','focusin']) {
  document.addEventListener(type, event => {
    if (!event.target.closest('#menu, #nav')) setMenu(false)
  })
}

const form = document.querySelector('#contact-form')
if (form) {
  const status = form.querySelector('[role=status]')
  const message = form.querySelector('textarea')
  form.oninput = () => {
    status.textContent = ''
    message.setCustomValidity(message.value.trim() ? '' : t('Enter a message.', 'اكتب رسالتك.'))
  }
  form.onsubmit = event => {
    event.preventDefault()
    status.textContent = t('Details checked. This demo did not send your message.', 'تم التحقق من البيانات. لم يتم إرسال رسالتك في هذه النسخة التجريبية.')
  }
}
document.querySelectorAll('.photo img').forEach(image => {
  function unavailable() {
    image.parentElement.textContent = t('Photo unavailable', 'الصورة غير متاحة')
  }
  image.onerror = unavailable
  if (image.complete && !image.naturalWidth) unavailable()
})
// Both the home page and filtered collection pages use the same rack.
const selectedCategory = new URLSearchParams(location.search).get('category')
const editions = [
  {
    id: 'shirts', number: t('02', '٠٢'),
    title: t('Classic', 'القميص'), emphasis: t('Shirt', 'الكلاسيكي'),
    action: t('Shop shirts', 'تسوّق القمصان')
  },
  {
    id: 'jackets', number: t('03', '٠٣'),
    title: t('City', 'جاكيت'), emphasis: t('Jacket', 'المدينة'),
    action: t('Shop jackets', 'تسوّق الجواكت')
  },
  {
    id: 'trousers', number: t('04', '٠٤'),
    title: t('Straight', 'البنطلون'), emphasis: t('Trousers', 'المستقيم'),
    action: t('Shop trousers', 'تسوّق البناطيل')
  },
  {
    id: 'shoes', number: t('05', '٠٥'),
    title: t('Low', 'الحذاء'), emphasis: t('Sneakers', 'الرياضي'),
    action: t('Shop shoes', 'تسوّق الأحذية')
  }
]
for (const { id, number, title, emphasis, action } of editions) {
  const section = document.getElementById(id)
  if (!section || (page !== 'index' && selectedCategory !== id)) continue
  const heading = page === 'index' ? 'h2' : 'h1'
  const rackId = { shirts: 'shirt-rack', jackets: 'jacket-rack', trousers: 'trousers-rack', shoes: 'shoe-shelf' }[id]
  const hint = id === 'shoes' ? t('Select a shoe to explore', 'اختر الحذاء للمعاينة') : t('Drag to swing, tap to view', 'اسحب للتحريك، واضغط للعرض')
  section.setAttribute('aria-labelledby', id + '-heading')
  section.innerHTML = `
    <div class="intro">
      <p class="eyebrow">${t('Essentials collection', 'مجموعة الأساسيات')} &nbsp;—&nbsp; ${number}</p>
      <${heading} id="${id}-heading">${title} <em>${emphasis}</em></${heading}>
      <a class="cta" href="${page === 'index' ? 'products.html?category=' + id + '#catalog' : '#catalog'}">
        <span>${action}</span>
        <svg class="arrow" viewBox="0 0 28 18" aria-hidden="true"><path d="M1 9h25m-8-8 8 8-8 8"/></svg>
      </a>
    </div>
    <div class="clothes-rack" id="${rackId}"></div>
    <div class="hero-foot">
      <p>${hint}<span class="demo">${t('Color preview','معاينة الألوان')}</span></p>
    </div>`
  section.hidden = false
  section.className = 'hero rack-hero'
  if (!initRack(document.getElementById(rackId), products, openProduct, id)) {
    section.remove()
    document.querySelector('.rack-links [href="#' + id + '"]')?.remove()
  }
}
if (page === 'index') {
  document.querySelector('.rack-links').setAttribute('aria-label', t('Interactive racks', 'حوامل الملابس التفاعلية'))
  document.querySelector('#preview').onclick = () => openProduct(products[0])
  initRack(document.querySelector('#rack'), products, openProduct, 'tees')
}
initShop()
// Keep the shortcut clear of small controls as they scroll past its corner.
if (document.querySelector('#cart, #contact-form, .shop-filters')) {
  const controls = ':is(#cart, #contact-form, .shop-filters) :is(a,button,input,textarea,select)'
  let pending = false
  function placeShortcut() {
    pending = false
    const {left, right, height} = whatsapp.getBoundingClientRect()
    const bottom = innerHeight - parseFloat(getComputedStyle(whatsapp).bottom)
    let edge = bottom
    const bounds = Array.from(document.querySelectorAll(controls), control => control.getBoundingClientRect())
      .filter(rect => rect.right > left - 6 && rect.left < right + 6)
      .sort((a,b) => b.top - a.top)
    for (const rect of bounds) {
      if (rect.top < edge + 6 && rect.bottom > edge - height - 6) edge = rect.top - 6
    }
    whatsapp.style.transform = 'translateY(' + (Math.max(height + 8, edge) - bottom) + 'px)'
  }
  function schedulePlacement() {
    if (!pending) requestAnimationFrame(placeShortcut)
    pending = true
  }
  addEventListener('scroll', schedulePlacement, { passive: true })
  addEventListener('resize', schedulePlacement)
  new ResizeObserver(schedulePlacement).observe(document.querySelector('main'))
  placeShortcut()
}
for (const hero of document.querySelectorAll('.hero')) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)')
  function resetLight() {
    hero.style.removeProperty('--light-offset')
  }
  hero.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType !== 'mouse') return
    const x = (event.clientX / innerWidth - .5) * 58
    const y = (event.clientY / innerHeight - .5) * 38
    hero.style.setProperty('--light-offset', x + 'px ' + y + 'px')
  })
  hero.addEventListener('pointerleave', resetLight)
  motion.addEventListener('change', resetLight)
}

