// International digits only, including country code.
const whatsappNumber = '201009039628'

export function whatsappURL(message = '') {
  const chat = 'https://wa.me/' + whatsappNumber
  return message ? chat + '?text=' + encodeURIComponent(message) : chat
}
