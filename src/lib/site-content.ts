// ─────────────────────────────────────────────────────────────────────
// Public-site copy for the Dec 2026 "Process Color" redesign.
// All marketing copy lives here so real content swaps in without
// touching layout.
//
// Anything in [brackets] is MOCK DATA waiting on Estevan / Kassa:
//   - Google rating + review count
//   - case study (client, numbers, quote)
//   - business-account features (confirm which are offered)
//   - minimum order for carbonless forms
// Services removed at the client's request (May 2026 email): custom
// packaging (bags, napkins, coasters, food packaging, gift card holders)
// and vehicle wraps. Do not add them back.
// ─────────────────────────────────────────────────────────────────────

export const CONTACT = {
  phone: '(323) 939-8911',
  phoneHref: 'tel:+13239398911',
  email: 'design@artisticprinting.com',
  street: '5878 W Pico Blvd',
  cityLine: 'Los Angeles, CA 90019',
  hours: 'Mon to Fri 8am to 6pm, Sat 9am to 2pm',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Artistic+Printing+Company+5878+W+Pico+Blvd+Los+Angeles+CA+90019',
  founded: '1995',
}

export const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/#industries', label: 'Who we serve' },
  { href: '/portfolio', label: 'Work' },
  { href: '/#accounts', label: 'Business accounts' },
  { href: '/guides', label: 'Guides' },
]

// Mock until confirmed: rating and review count.
export const PROOF_LINE = [
  '[4.9] stars on Google, [120] reviews',
  'Family owned since 1995',
  'Free delivery in LA',
  'Most jobs 24 to 48 hrs',
]

// Not shown on the site yet. Fill in from a real job (with the client's OK),
// then add the case study section back to the home page.
export const CASE_STUDY = {
  heading: '[Clinic name] swapped photocopies for numbered NCR sets.',
  body: "[Two sentences on the problem, what Artistic printed, and what changed for the front desk. Written from a real job, with the client's OK.]",
  stats: [
    { value: '[12]', label: 'Forms rebuilt' },
    { value: '[24 hr]', label: 'Reorder time' },
  ],
  quote: '[A short quote from the office manager, in their own words.]',
  attribution: '[Name], [Title], [Clinic]',
}

export interface WorkItem {
  title: string
  spec: string
  image: string
  alt: string
  href: string
}

// Stock stand-ins. Replace with Artistic's own jobs shot on one seamless backdrop.
export const WORK: WorkItem[] = [
  { title: 'Carbonless sets', spec: '3 part / color coded', image: '/images/carbonless-sets.jpg', alt: 'Stack of multi-part carbonless sets with colored edges', href: '/carbonless-forms-printing-los-angeles' },
  { title: 'Cafe menu', spec: 'Cover stock / clip', image: '/images/menu.jpg', alt: 'Printed cafe menu on a clipboard', href: '/hospitality-printing-los-angeles' },
  { title: 'Business cards', spec: 'Black stock / white ink', image: '/images/business-cards.jpg', alt: 'Black business cards on marble', href: '/business-card-printing-los-angeles' },
  { title: 'Booklet series', spec: 'Saddle stitched', image: '/images/booklets.jpg', alt: 'Set of four printed booklets', href: '/brochure-printing-los-angeles' },
  { title: 'Event banner', spec: 'Wide format', image: '/images/banner.jpg', alt: 'Banner coming off a wide format printer', href: '/banner-printing-los-angeles' },
  { title: 'Posters', spec: 'Large format', image: '/images/posters.jpg', alt: 'Printed posters on a brick wall', href: '/large-format-printing-los-angeles' },
]

export const SERVICES = [
  { name: 'Carbonless forms', spec: '2 to 4 part', href: '/carbonless-forms-printing-los-angeles' },
  { name: 'Business cards', spec: 'Cards to envelopes', href: '/business-card-printing-los-angeles' },
  { name: 'Brochures & booklets', spec: 'Fold / stitch / bind', href: '/brochure-printing-los-angeles' },
  { name: 'Flyers & menus', spec: 'Text to cover stock', href: '/flyer-printing-los-angeles' },
  { name: 'Signs & banners', spec: 'Vinyl / mesh / rigid', href: '/banner-printing-los-angeles' },
  { name: 'Wallpapers & posters', spec: 'Large format', href: '/large-format-printing-los-angeles' },
  { name: 'Statements & mailing', spec: 'Variable data + mail', href: '/guides/statement-printing-and-mailing-how-it-works' },
]

// Each needs Estevan's confirmation before launch.
export const ACCOUNT_FEATURES = [
  { title: 'Specs saved for reorders', body: 'Tell us "same as last time" and we print it. Paper, parts, numbering and finishing stay on file.' },
  { title: 'One named contact', body: 'The same person handles your jobs every time, by phone or email.' },
  { title: 'Brand standards on file', body: 'Logos, colors and approved templates kept ready, so every location prints on brand.' },
  { title: 'Net terms', body: 'Invoicing on terms for approved business accounts.', highlight: true },
]

export const INDUSTRIES = [
  { name: 'Healthcare', desc: 'Intake forms, carbonless referral sets, patient brochures, wayfinding', href: '/healthcare-printing-los-angeles' },
  { name: 'Hospitality', desc: 'Menus, table tents, flyers, signage', href: '/hospitality-printing-los-angeles' },
  { name: 'Education', desc: 'Course catalogs, handbooks, event flyers, certificates', href: '/education-printing-los-angeles' },
  { name: 'Automotive', desc: 'Sales brochures, repair orders, showroom signage', href: '/automotive-printing-los-angeles' },
]

// Carried over from the previous site. Confirm each with Estevan.
export const CLIENTS = [
  'Kaiser Permanente', 'Cedars-Sinai', 'LABioMed', 'Vista Hospital', 'UCLA Extension', 'Toyota',
  'Honda of Downtown LA', 'Jim Falk Lexus', 'Broadway Federal Bank', 'Beverly Hills Café',
]

export const NEIGHBORHOODS = [
  'Mid-City', 'Koreatown', 'Miracle Mile', 'Culver City', 'Beverly Hills',
  'West Adams', 'Hollywood', 'Downtown', 'Westwood',
]

export const FEATURED_GUIDES = [
  { tag: 'Carbonless', tagColor: 'var(--ap-m-text)', title: 'Padded vs booked vs snap-set: which format should you order?', href: '/guides/padded-vs-booked-vs-snap-set-carbonless-forms' },
  { tag: 'Color', tagColor: '#0078a8', title: 'Pantone vs CMYK: when do you need a spot color?', href: '/guides/pantone-vs-cmyk-spot-color-vs-process-printing' },
  { tag: 'Files', tagColor: 'var(--ap-k)', title: 'How to set up a print-ready file: bleed, 300 DPI, CMYK', href: '/guides/print-ready-file-setup-bleed-safe-zone-300-dpi-cmyk' },
]

export const QUOTE_OPTIONS = [
  'Carbonless forms',
  'Business cards and stationery',
  'Brochures and booklets',
  'Flyers and menus',
  'Signs and banners',
  'Wallpapers and posters',
  'Statements and mailing',
  'Other',
]
