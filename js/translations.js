const storageKey = 'hassan.lang'
function currentLanguage() {
  try { return localStorage.getItem(storageKey) === 'ar' ? 'ar' : 'en' }
  catch { return 'en' }
}
export const lang = currentLanguage()
export const t = (english, arabic) => lang === 'ar' ? arabic : english
export function switchLanguage() {
  try {
    localStorage.setItem(storageKey, t('ar', 'en'))
    location.reload()
  } catch {
    alert(t('Please enable local storage to change language.', 'يرجى تفعيل التخزين المحلي لتغيير اللغة.'))
  }
}
export function localize() {
  document.documentElement.lang = lang
  document.documentElement.dir = t('ltr', 'rtl')
  if (lang === 'ar') {
    document.querySelectorAll('[data-ar]').forEach(el => {
      if (el.tagName === 'META') el.content = el.dataset.ar
      else if (el.tagName === 'IMG') el.alt = el.dataset.ar
      else el.textContent = el.dataset.ar
    })
  }
}

