export const WHATSAPP_NUMBER = '919XXXXXXXXX'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'm interested in NutriBalls Dry Fruit Laddu.")}`

export function getWhatsAppURL(packaging, quantity = 1) {
  const pkg = PRICING[packaging]
  if (!pkg) return WHATSAPP_URL
  const total = pkg.price * quantity
  const message = `Hi! I'd like to order ${quantity}x NutriBalls Dry Fruit Laddu (${pkg.label}) - Rs.${total}`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const BRAND = {
  name: 'NutriBalls',
  tagline: 'Energy Fuel for Life',
  description: 'Plant-based protein laddus made with dry fruits. 0% added sugar, 100% vegan.',
  email: 'hello@nutriballs.in',
  fssai: 'XXXXXXXXXXXXXXXXX',
}

export const SOCIAL_LINKS = {
  instagram: '#',
  facebook: '#',
  twitter: '#',
}

export const PRICING = {
  giftBox: { label: 'Gift Box', pieces: 12, weight: '250g', price: 499, mrp: 599 },
  canister: { label: 'Canister', pieces: 15, weight: '300g', price: 549, mrp: 649 },
  pouch: { label: 'Pouch Pack', pieces: 6, weight: '125g', price: 249, mrp: 299 },
}

export const STATS = [
  { value: 500, suffix: '+', label: 'Orders Delivered' },
  { value: 1000, suffix: '+', label: 'Happy Customers' },
  { value: 15, suffix: '+', label: 'Cities Served' },
  { value: 4.8, suffix: '', label: 'Average Rating' },
]

export const TRUST_SIGNALS = [
  { id: 'fssai', label: 'FSSAI Certified', sublabel: 'Food Safety Assured' },
  { id: 'homemade', label: '100% Homemade', sublabel: 'Small Batch' },
  { id: 'preservative', label: 'No Preservatives', sublabel: 'All Natural' },
  { id: 'sugar', label: '0% Added Sugar', sublabel: 'Date Sweetened' },
  { id: 'shipping', label: 'Free Shipping', sublabel: 'Orders above Rs.500' },
]

export const ANNOUNCEMENT_MESSAGES = [
  'FSSAI Certified',
  '100% Homemade',
  'No Preservatives',
  'Free Shipping above Rs.500',
  '0% Added Sugar',
]

// Bilingual ornaments — English primary, Devanagari as cultural accent.
// Added in the Desi-Modern refinement. Never replaces English copy — used
// as small ornamental labels, marquee accents, and easter eggs.
export const LOCALIZED = {
  marquee: [
    { en: 'FSSAI Certified', hi: 'शुद्ध' },
    { en: '100% Homemade', hi: 'घर जैसा' },
    { en: 'No Preservatives', hi: 'प्राकृतिक' },
    { en: 'Free Shipping above Rs.500', hi: 'प्यार से' },
    { en: '0% Added Sugar', hi: 'पोषण' },
    { en: 'Plant Protein', hi: 'लड्डू' },
  ],
  sectionLabels: {
    product: { en: 'Plant Protein', hi: 'लड्डू' },
    ingredients: { en: 'Ingredients', hi: 'सामग्री' },
    nutrition: { en: 'Nutrition Facts', hi: 'पोषण' },
    testimonials: { en: 'From our customers', hi: 'प्रशंसा' },
    story: { en: 'Our Story', hi: 'हमारी कहानी' },
    promises: { en: 'Our Promise', hi: 'हमारा वादा' },
    vision: { en: 'Our Vision', hi: 'हमारा स्वप्न' },
    packaging: { en: 'Packaging', hi: 'तीन पैक' },
    contact: { en: 'Get in touch', hi: 'संपर्क' },
    benefits: { en: 'Why NutriBalls', hi: 'क्यों' },
  },
  footerTagline: 'प्यार से, भारत में बना',
  madeWithLove: 'Made with love in India',
}

export const NUTRITION_FACTS = {
  energy: '425 Kcal',
  protein: '13g',
  fat: '19g',
  carbs: '49g',
  fiber: '7g',
  addedSugar: '0g',
}

export const INGREDIENTS = [
  'Dates',
  'Cashew Nuts',
  'Peanuts',
  'Almonds',
  'Coconut',
  'Desiccated Coconut',
  'Pumpkin Seeds',
  'Flax Seeds',
  'Pink Salt',
]

// Ingredients with Hindi transliteration for the diagram labels.
export const INGREDIENTS_BILINGUAL = [
  { en: 'Dates', hi: 'खजूर' },
  { en: 'Cashew Nuts', hi: 'काजू' },
  { en: 'Peanuts', hi: 'मूंगफली' },
  { en: 'Almonds', hi: 'बादाम' },
  { en: 'Coconut', hi: 'नारियल' },
  { en: 'Desiccated Coconut', hi: 'सूखा नारियल' },
  { en: 'Pumpkin Seeds', hi: 'कद्दू के बीज' },
  { en: 'Flax Seeds', hi: 'अलसी' },
  { en: 'Pink Salt', hi: 'सेंधा नमक' },
]

export const BENEFITS = [
  { icon: '🌱', label: '100% Vegan' },
  { icon: '🚫', label: '0% Added Sugar' },
  { icon: '🌾', label: 'Gluten Free' },
  { icon: '🛡️', label: 'No Preservatives' },
  { icon: '⚡', label: 'Power Packed' },
]

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer',
    quote: 'NutriBalls replaced my evening chips and cookies. I feel so much more energetic during my late work sessions!',
    rating: 5,
    verified: true,
  },
  {
    name: 'Rahul Mehta',
    role: 'Fitness Trainer',
    quote: 'Perfect post-workout snack. High protein, no added sugar — exactly what I recommend to my clients.',
    rating: 5,
    verified: true,
  },
  {
    name: 'Ananya Gupta',
    role: 'Working Mom',
    quote: 'Finally a healthy snack my kids actually love! The dry fruit laddu tastes amazing and I trust the ingredients.',
    rating: 5,
    verified: true,
  },
  {
    name: 'Vikram Singh',
    role: 'Marketing Manager',
    quote: 'Keeps me going through back-to-back meetings. Way better than the vending machine options at office.',
    rating: 4,
    verified: true,
  },
  {
    name: 'Sneha Patel',
    role: 'Yoga Instructor',
    quote: 'I recommend these to all my students. Clean ingredients, great taste, and the perfect pre-yoga energy boost.',
    rating: 5,
    verified: true,
  },
  {
    name: 'Arjun Desai',
    role: 'College Student',
    quote: 'Best study snack ever! Keeps me focused during long exam sessions without the sugar crash.',
    rating: 5,
    verified: true,
  },
  {
    name: 'Meera Iyer',
    role: 'Nutritionist',
    quote: 'As a nutritionist, I\'m very picky about ingredients. NutriBalls checks every box — clean, wholesome, and delicious.',
    rating: 5,
    verified: true,
  },
  {
    name: 'Karthik Reddy',
    role: 'Marathon Runner',
    quote: 'These laddus are my go-to fuel before long runs. Natural energy without any junk. Highly recommend!',
    rating: 4,
    verified: true,
  },
]
