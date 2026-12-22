export const SALON_INFO = {
  name: 'BFDesigns',
  tagline: 'Hair Salon & Design Studio',
  category: 'Hair Salon',
  ownership: 'Independent Studio',
  street: '2739 NC-55 Ste 210',
  cityStateZip: 'Cary, NC 27519',
  country: 'United States',
  fullAddress: '2739 NC-55 Ste 210, Cary, NC 27519, United States',
  nearbyArea: 'Serving Cary & Morrisville, NC',
  phoneDisplay: '+1 919-760-0669',
  phoneHref: 'tel:+19197600669',
  ratingLabel: '5.0 Rating',
  coordinates: {
    lat: 35.7851677,
    lng: -78.8730172,
  },
  mapsUrl:
    'https://www.google.com/maps/place/BFDesigns/data=!4m7!3m6!1s0x89ac9298db22c6e7:0x38697675dc2b66b!8m2!3d35.7851677!4d-78.8730172!16s%2Fg%2F1pt_s822j!19sChIJ58Yi25iSrIkRa7bCXWeXhgM',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=35.7851677,-78.8730172&z=15&output=embed',
  availabilityNote: 'Call +1 919-760-0669 for current studio hours, pricing, and same-week availability.',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/book' },
]

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'cuts', label: 'Cuts & Styling' },
  { id: 'color', label: 'Color & Dimension' },
  { id: 'treatments', label: 'Care & Smoothing' },
  { id: 'events', label: 'Occasion Styling' },
]

export const SERVICES = [
  {
    id: 'precision-haircut',
    category: 'cuts',
    categoryLabel: 'Cuts & Styling',
    title: 'Precision Haircut & Finish',
    duration: '60 min',
    pricing: 'Custom Quote',
    description:
      'A consultation-led haircut shaped to your natural texture, face structure, and daily routine, finished with a smooth salon blowout.',
    featured: true,
    image: '/images/look-cut.jpg',
  },
  {
    id: 'signature-blowout',
    category: 'cuts',
    categoryLabel: 'Cuts & Styling',
    title: 'Signature Blowout & Waves',
    duration: '45 min',
    pricing: 'Custom Quote',
    description:
      'Cleansing wash, nourishing care, and tailored heat styling for bouncy volume, polished sleekness, or effortless soft waves.',
    featured: false,
    image: '/images/look-blowout.jpg',
  },
  {
    id: 'mens-tailored-cut',
    category: 'cuts',
    categoryLabel: 'Cuts & Styling',
    title: 'Tailored Short & Crop Cuts',
    duration: '40 min',
    pricing: 'Custom Quote',
    description:
      'Clean silhouettes with scissor-over-comb balance and refined tapering designed to grow out neatly between studio visits.',
    featured: false,
    image: '/images/studio-detail.jpg',
  },
  {
    id: 'custom-balayage',
    category: 'color',
    categoryLabel: 'Color & Dimension',
    title: 'Custom Balayage & Lived-In Color',
    duration: '150–180 min',
    pricing: 'Consultation Required',
    description:
      'Hand-painted dimensional brightness blended softly from the root for sunlit, low-maintenance grow-out tailored to your tone.',
    featured: true,
    image: '/images/look-balayage.jpg',
  },
  {
    id: 'dimensional-highlights',
    category: 'color',
    categoryLabel: 'Color & Dimension',
    title: 'Full & Partial Highlights',
    duration: '120–150 min',
    pricing: 'Consultation Required',
    description:
      'Strategic foiling paired with a custom gloss toner to add bright contrast, ribboned depth, and luminous multi-tonal movement.',
    featured: false,
    image: '/images/look-blowout.jpg',
  },
  {
    id: 'single-process-gloss',
    category: 'color',
    categoryLabel: 'Color & Dimension',
    title: 'Rich Single-Process Color & Gloss',
    duration: '90 min',
    pricing: 'Custom Quote',
    description:
      'Seamless root-to-end pigment refresh or grey blending elevated with a shine-enhancing demi-permanent glaze.',
    featured: false,
    image: '/images/look-blowout.jpg',
  },
  {
    id: 'smoothing-treatment',
    category: 'treatments',
    categoryLabel: 'Care & Smoothing',
    title: 'Frizz Control & Smoothing Ritual',
    duration: '120 min',
    pricing: 'Consultation Required',
    description:
      'Humidity-resistant smoothing care ideal for North Carolina weather, leaving strands soft, manageable, and radiant.',
    featured: false,
    image: '/images/studio-detail.jpg',
  },
  {
    id: 'deep-restorative-mask',
    category: 'treatments',
    categoryLabel: 'Care & Smoothing',
    title: 'Deep Hydration & Curl Care',
    duration: '30–45 min',
    pricing: 'Add-On / Standalone',
    description:
      'Targeted botanical moisture and bond-supporting care to define texture, restore elasticity, and revive dry or color-treated hair.',
    featured: true,
    image: '/images/look-texture.jpg',
  },
  {
    id: 'bridal-event-styling',
    category: 'events',
    categoryLabel: 'Occasion Styling',
    title: 'Bridal & Special Event Styling',
    duration: '60–90 min',
    pricing: 'By Consultation',
    description:
      'Sculptural updos, romantic soft chignons, and camera-ready waves crafted for weddings, portraits, and milestone celebrations.',
    featured: true,
    image: '/images/look-styling.jpg',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Sunlit Honey Balayage',
    category: 'color',
    categoryLabel: 'Color & Dimension',
    caption: 'Warm caramel ribbons hand-painted for soft, lived-in dimension and movement.',
    image: '/images/look-balayage.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g2',
    title: 'Precision Bob & Blowout',
    category: 'cuts',
    categoryLabel: 'Cuts & Styling',
    caption: 'Tailored short silhouette finished with a smooth paddle-brush blowout in warm daylight.',
    image: '/images/look-cut.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g3',
    title: 'Sculptural Bridal Updo',
    category: 'events',
    categoryLabel: 'Occasion Styling',
    caption: 'Softly pinned low chignon accented with delicate face-framing tendrils.',
    image: '/images/look-styling.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g4',
    title: 'Natural Texture & Volume',
    category: 'treatments',
    categoryLabel: 'Care & Texture',
    caption: 'Hydration-focused care celebrating soft, defined curls and natural healthy volume.',
    image: '/images/look-texture.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g5',
    title: 'Round-Brush Signature Blowout',
    category: 'cuts',
    categoryLabel: 'Cuts & Styling',
    caption: 'Layered movement shaped with gentle heat styling for bounce and soft shine.',
    image: '/images/look-blowout.jpg',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g6',
    title: 'Restorative Wash & Ritual',
    category: 'studio',
    categoryLabel: 'The Studio',
    caption: 'Calming shampoo and conditioning care designed for comfort from start to finish.',
    image: '/images/studio-detail.jpg',
    aspect: 'aspect-[4/3]',
  },
]

export const PILLARS = [
  {
    number: '01',
    title: 'Consultation First',
    description:
      'Every appointment begins with a thoughtful conversation about your hair history, texture, lifestyle, and maintenance goals.',
  },
  {
    number: '02',
    title: 'Independent Studio Care',
    description:
      'Enjoy unhurried, one-on-one attention in a calm Cary suite designed for comfort, privacy, and consistent craftsmanship.',
  },
  {
    number: '03',
    title: 'Tailored to NC Climate',
    description:
      'From humidity-smart smoothing to soft lived-in color, every finish is built to look effortless beyond the salon chair.',
  },
]

export const FAQS = [
  {
    q: 'How do I book an appointment at BFDesigns?',
    a: 'You can submit an appointment request directly on our Contact page or call the studio at +1 919-760-0669 for the fastest scheduling confirmation.',
  },
  {
    q: 'Where is the salon located and is parking available?',
    a: 'BFDesigns is located at 2739 NC-55 Ste 210, Cary, NC 27519 — conveniently positioned along NC-55 near Morrisville with easy local access. Click Directions on any page for exact Google Maps routing.',
  },
  {
    q: 'How is service pricing determined?',
    a: 'Because hair length, density, color history, and desired results vary for every guest, we confirm transparent custom pricing during your consultation or by phone prior to beginning any service.',
  },
  {
    q: 'What should I bring to a color or bridal consultation?',
    a: 'Feel free to share two or three inspiration photos along with a brief note on any recent color treatments, glosses, or smoothing services you have received over the past year.',
  },
]
