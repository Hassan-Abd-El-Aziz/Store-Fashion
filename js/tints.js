// The ivory fabric is much lighter than the hanger. Use its luminance
// to model folds and weave, keeping the darker wood and hook intact.
const namespace = 'http://www.w3.org/2000/svg'
const defs = document.createElementNS(namespace, 'svg')
defs.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none'
defs.setAttribute('aria-hidden', 'true')

function fabricFilter(hex) {
  const id = 'fabric-' + hex.slice(1)
  if (document.getElementById(id)) return id
  if (!defs.isConnected) document.body.append(defs)
  const filter = document.createElementNS(namespace, 'filter')
  filter.id = id
  filter.setAttribute('color-interpolation-filters', 'sRGB')
  const channels = ['R','G','B'].map((key,i) => {
    const value = parseInt(hex.slice(1 + 2*i, 3 + 2*i), 16) / 255
    const exponent = 1.2 + (1 - value) * 2.8
    const amplitude = value / Math.pow(.905, exponent)
    return `<feFunc${key} type="gamma" amplitude="${amplitude}" exponent="${exponent}"/>`
  })
  filter.innerHTML = `
    <feColorMatrix in="SourceGraphic" values="
      0 0 0 0 0
      0 0 0 0 0
      0 0 0 0 0
      -6 15 0 0 -2.35" result="mask"/>
    <feColorMatrix in="SourceGraphic" type="saturate" values="0"/>
    <feComponentTransfer>${channels.join('')}</feComponentTransfer>
    <feComposite in2="mask" operator="in" result="fabric"/>
    <feComposite in="SourceGraphic" in2="mask" operator="out"/>
    <feComposite in2="fabric" operator="arithmetic" k2="1" k3="1"/>`
  defs.append(filter)
  return id
}

export function setTint(img, color) {
  if (color?.tint && !color.images && /^#[a-f0-9]{6}$/i.test(color.swatch)) {
    img.style.setProperty('--fabric', 'url(#' + fabricFilter(color.swatch) + ')')
  } else {
    img.style.removeProperty('--fabric')
  }
}
