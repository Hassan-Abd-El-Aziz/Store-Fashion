import { lang, t } from './translations.js'
import { setTint } from './tints.js'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (v, min, max) => Math.max(min, Math.min(v, max))

// Only moving hangers participate in the integrator. Angles use degrees.
const moving = new Set()
let frame = 0
let previous = 0
function tick(now) {
  const dt = Math.min(.032, (now - previous) / 1000)
  previous = now
  for (const item of moving) {
    item.speed -= item.angle * 49 * dt
    item.speed *= Math.exp(-4.8 * dt)
    item.angle += item.speed * dt
    if (reduced.matches || Math.abs(item.angle) + Math.abs(item.speed) < .06) {
      item.angle = item.speed = 0
      moving.delete(item)
    }
    item.swing.style.transform = 'rotate(' + item.angle + 'deg)'
  }
  frame = moving.size ? requestAnimationFrame(tick) : 0
}
function nudge(item, impulse) {
  if (!item || item.drag || reduced.matches) return
  item.speed = clamp(item.speed + impulse, -85, 85)
  moving.add(item)
  if (!frame) {
    previous = performance.now()
    frame = requestAnimationFrame(tick)
  }
}

export function initRack(container, products, openProduct, category) {
  const rack = products.filter(p => p.category === category)
    .flatMap(product => product.colors
      .filter(color => (color.images || product.images).side)
      .map(color => ({ product, color })))
  if (!rack.length) return false
  const shelf = category === 'shoes'
  const rtl = lang === 'ar'
  let offset = 0
  let items = []
  container.innerHTML = '<div class="rail" aria-hidden="true"><i></i><i></i><span class="rail-cap"></span></div><div class="rack-pager"></div>'
  if (shelf) {
    container.querySelector('.rail').remove()
    for (const tier of ['upper', 'lower']) {
      const ledge = document.createElement('div')
      ledge.className = 'ledge ' + tier
      if (tier === 'lower' && rack.length < 4) ledge.hidden = true
      container.append(ledge)
    }
  }
  const pager = container.querySelector('.rack-pager')
  const position = document.createElement('output')
  position.dir = 'ltr'
  position.setAttribute('aria-label', shelf ? t('First shoe', 'أول حذاء') : t('First visible hanger', 'أول شماعة ظاهرة'))

  function createItem(index) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = shelf ? 'shelf-shoe' : 'hanger'
    button.innerHTML = '<span class="hanger-drop"><span class="hanger-swing"><span class="hanger-yaw"><img class="rack-side" alt="" draggable="false"><img class="rack-front" alt="" draggable="false"></span></span></span>'
    if (category !== 'tees' && document.body.dataset.page === 'index') {
      button.querySelectorAll('img').forEach(img => { img.loading = 'lazy' })
    }
    container.insertBefore(button, pager)
    const swing = button.querySelector('.hanger-swing')
    const item = { button, swing, angle: 0, speed: 0 }
    const show = () => {
      if (item.drag || button.classList.contains('reveal')) return
      button.classList.add('reveal')
      button.style.zIndex = 20
      if (shelf) return
      nudge(item, 19)
      nudge(items[index-1], 10)
      nudge(items[index+1], -10)
    }
    const hide = () => {
      button.classList.remove('reveal')
      button.style.zIndex = ''
    }
    button.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && !e.buttons) show()
    })
    button.addEventListener('pointerleave', () => {
      if (!button.matches(':focus-visible')) hide()
    })
    button.onfocus = () => { if (button.matches(':focus-visible')) show() }
    button.onblur = hide
    if (shelf) {
      button.onclick = () => {
        hide()
        openProduct(item.product, item.color)
      }
      return item
    }
    let dragged = false
    button.onpointerdown = e => {
      if (e.button !== 0 || !e.isPrimary) return
      dragged = false
      button.setPointerCapture(e.pointerId)
      moving.delete(item)
      item.drag = { x:e.clientX, y:e.clientY, start:item.angle, time:e.timeStamp,
        id:e.pointerId, height:button.offsetHeight }
    }
    button.onpointermove = e => {
      const d = item.drag
      if (d?.id !== e.pointerId) return
      const dx = e.clientX - d.x
      if (!dragged && Math.hypot(dx, e.clientY - d.y) < 7) return
      dragged = true
      if (reduced.matches) return
      const angle = clamp(d.start - dx * 70 / d.height, -29, 29)
      item.speed = (angle - item.angle) * 1000 / Math.max(12, e.timeStamp - d.time)
      item.angle = angle
      d.time = e.timeStamp
      swing.style.transform = 'rotate(' + angle + 'deg)'
    }
    button.onlostpointercapture = button.onpointercancel = button.onpointerup = e => {
      if (item.drag?.id !== e.pointerId) return
      if (e.timeStamp - item.drag.time > 90) item.speed = 0
      item.drag = null
      nudge(item, 0)
      if (dragged) {
        hide()
        nudge(items[index-1], item.speed / 4)
        nudge(items[index+1], item.speed / 4)
      }
    }
    button.onclick = e => {
      if (!dragged || !e.detail) {
        hide()
        openProduct(item.product, item.color)
      }
    }
    return item
  }

  function populate() {
    position.textContent = String(offset + 1).padStart(2, '0') + ' / ' + String(rack.length).padStart(2, '0')
    items.forEach((item, i) => {
      const index = (i + offset) % rack.length
      const { product, color } = rack[index]
      item.product = product
      item.color = color
      const images = color.images || product.images
      const {button} = item
      button.setAttribute('aria-label', t('Preview ', 'معاينة ') + product.name[lang] + ' · ' + color[lang])
      const side = button.querySelector('.rack-side')
      const front = button.querySelector('.rack-front')
      side.onerror = () => { side.onerror = null; side.src = product.images.front; side.alt = product.name[lang] }
      front.onerror = () => { front.onerror = null; front.src = product.images.side; front.alt = product.name[lang] }
      setTint(side, color)
      setTint(front, color)
      side.src = images.side
      front.src = images.front
    })
  }
  for (const step of [-1, 1]) {
    const arrow = document.createElement('button')
    arrow.type = 'button'
    arrow.textContent = (step === 1) !== rtl ? '→' : '←'
    arrow.setAttribute('aria-label', step === 1 ? t('Next hanger','الشماعة التالية') : t('Previous hanger','الشماعة السابقة'))
    if (shelf) arrow.setAttribute('aria-label', step === 1 ? t('Next shoe','الحذاء التالي') : t('Previous shoe','الحذاء السابق'))
    arrow.onclick = () => {
      offset = (rack.length + offset + step) % rack.length
      populate()
      if (!shelf) items.forEach(item => nudge(item, step * 35))
    }
    pager.append(arrow)
    if (step === -1) pager.append(position)
  }

  function layout() {
    const mobile = matchMedia('(max-width:800px)').matches
    const limit = shelf ? 5 : category !== 'tees' ? (mobile ? 3 : 5) : (mobile ? 5 : 7)
    const count = Math.min(limit, rack.length)
    if (items.length !== count) {
      items.forEach(item => { moving.delete(item); item.button.remove() })
      items = Array.from({length:count}, (_, i) => createItem(i))
      pager.style.display = rack.length > count ? 'flex' : 'none'
      populate()
    }
    if (shelf) {
      items.forEach(({button}, i) => {
        const lower = i >= 3
        const rowCount = lower ? count - 3 : Math.min(count, 3)
        const position = (i % 3 + .5) / rowCount
        button.style.left = (rtl ? 1 - position : position) * 100 + '%'
        button.classList.toggle('lower', lower)
      })
      return
    }
    const width = container.clientWidth
    // Clamp the reveal to the approximate half-width of each front silhouette.
    const halfWidth = { tees: .43, shirts: .36, jackets: .4, trousers: .21 }
    const edge = items[0].button.offsetHeight * (halfWidth[category] ?? .43)
    const compact = !mobile && container.clientHeight <= 490
    const gutter = category === 'tees' ? (mobile ? .10 : .125) : (compact ? .20 : .15)
    const margin = Math.max(gutter, .5 / count)
    const spacing = count === 1 ? .5 : (1 - margin * 2) / (count - 1)
    items.forEach(({button}, i) => {
      const x = (margin + spacing * i) * width
      const left = rtl ? width - x : x
      button.style.left = left + 'px'
      button.style.width = (spacing * width) + 'px'
      button.style.setProperty('--slide', clamp(left, edge, width-edge) - left + 'px')
    })
  }
  layout()
  new ResizeObserver(layout).observe(container)
  if (window.gsap && !reduced.matches && 'IntersectionObserver' in window) {
    const entrance = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      entrance.disconnect()
      if (!reduced.matches) window.gsap.timeline().from(container.querySelectorAll('.hanger-drop'), {
        y: shelf ? 0 : -46, opacity: 0, stagger:.075, duration:.83, ease:'back.out(1.25)', clearProps:'transform,opacity'
      })
    })
    entrance.observe(container)
  }
  return true
}
