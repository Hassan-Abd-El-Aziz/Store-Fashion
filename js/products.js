// Category IDs are used in the links, so keep them stable when renaming a section.
export const categories = [
  {id: 'tees', en: 'T-shirts', ar: 'التيشيرتات'},
  {id: 'shirts', en: 'Shirts', ar: 'القمصان'},
  {id: 'jackets', en: 'Jackets', ar: 'الجواكت'},
  {id: 'trousers', en: 'Trousers', ar: 'البناطيل'},
  {id: 'shoes', en: 'Shoes', ar: 'الأحذية'}
];

const colors = {
  ivory: { en: 'Ivory', ar: 'عاجي', swatch: '#eee8d9' },
  blush: { en: 'Blush', ar: 'وردي', swatch: '#dda8a4', tint: true },
  clay: { en: 'Clay', ar: 'طوبي', swatch: '#b36a50', tint: true },
  sage: { en: 'Sage', ar: 'أخضر هادئ', swatch: '#96a889', tint: true },
  sky: { en: 'Sky blue', ar: 'سماوي', swatch: '#9cbcd5', tint: true },
  navy: { en: 'Navy', ar: 'كحلي', swatch: '#354867', tint: true },
  charcoal: { en: 'Charcoal', ar: 'فحمي', swatch: '#39383b', tint: true }
};

// For actual per-color photos, supply an array of { id, en, ar, swatch, images } instead.
const palette = (...ids) => ids.map(id => ({ id, ...colors[id] }));

// Prices in EGP and sample sizes are for preview. Use unique IDs and string sizes.
export const products = [
  {
    id: 'ivory-shirt',
    category: 'tees',
    name: { en: 'The Daily Tee', ar: 'التيشيرت اليومي' },
    description: {
      en: 'A relaxed crew neck with a straight hem and a small HASSAN signature at the chest. Cut to wear loose or tucked in.',
      ar: 'تيشيرت مريح بياقة مستديرة وحافة مستقيمة وتوقيع HASSAN صغير على الصدر. صُمّم لارتدائه فوق الخصر أو داخل البنطال.'
    },
    currency: 'EGP',
    price: 950,
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    colors: palette('ivory', 'blush', 'clay', 'sage', 'sky', 'navy', 'charcoal'),
    images: {
      front: 'assets/images/products/hassan-front.png',
      side: 'assets/images/products/hassan-side.png',
      back: 'assets/images/products/hassan-back.png'
    }
  },
  {
    id: 'classic-shirt',
    category: 'shirts',
    name: { en: 'The Classic Shirt', ar: 'القميص الكلاسيكي' },
    description: {
      en: 'A collared shirt with long sleeves. Roll up the cuffs or wear it buttoned under a jacket.',
      ar: 'قميص بياقة وأكمام طويلة. يمكنك طيّ الأكمام أو ارتداؤه بأزرار مغلقة تحت الجاكيت.'
    },
    currency: 'EGP',
    price: 1250,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    colors: palette('sky', 'ivory', 'blush', 'navy', 'charcoal'),
    images: {
      front: 'assets/images/products/shirt-front.png',
      side: 'assets/images/products/shirt-side.png',
      back: 'assets/images/products/shirt-back.png'
    }
  },
  {
    id: 'city-jacket',
    category: 'jackets',
    name: { en: 'The City Jacket', ar: 'جاكيت المدينة' },
    description: {
      en: 'A short jacket for layering over a crew neck or an open-collar shirt.',
      ar: 'جاكيت قصير يناسب التيشيرتات ذات الياقة الدائرية والقمصان المفتوحة عند الرقبة.'
    },
    currency: 'EGP',
    price: 2250,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    colors: palette('sage', 'clay', 'ivory', 'navy', 'charcoal'),
    images: {
      front: 'assets/images/products/jacket-front.png',
      side: 'assets/images/products/jacket-side.png',
      back: 'assets/images/products/jacket-back.png'
    }
  },
  {
    id: 'straight-trousers',
    category: 'trousers',
    name: { en: 'Straight Trousers', ar: 'بنطلون بقصّة مستقيمة' },
    description: {
      en: 'Straight trousers with a clean line from hip to hem. Choose your waist size in inches.',
      ar: 'بنطلون بقصّة مستقيمة من أعلى الساق إلى الحافة. اختر مقاس الخصر بالبوصة.'
    },
    currency: 'EGP',
    price: 1450,
    sizes: ['28', '30', '32', '34', '36', '38'],
    inStock: true,
    colors: palette('navy', 'ivory', 'sage', 'clay', 'charcoal'),
    images: {
      front: 'assets/images/products/trousers-front.png',
      side: 'assets/images/products/trousers-side.png',
      back: 'assets/images/products/trousers-back.png'
    }
  },
  {
    id: 'low-sneakers',
    category: 'shoes',
    name: { en: 'Low Sneakers', ar: 'حذاء رياضي منخفض' },
    description: {
      en: 'An everyday low-top sneaker to pair with relaxed trousers. Select your European shoe size.',
      ar: 'حذاء رياضي منخفض للارتداء اليومي مع البناطيل المريحة. اختر مقاسك بالنظام الأوروبي.'
    },
    currency: 'EGP',
    price: 1750,
    sizes: ['39', '40', '41', '42', '43', '44', '45'],
    inStock: true,
    colors: palette('ivory', 'clay', 'sky', 'navy', 'charcoal'),
    images: {
      front: 'assets/images/products/shoes-front.png',
      side: 'assets/images/products/shoes-side.png',
      back: 'assets/images/products/shoes-back.png'
    }
  }
];
