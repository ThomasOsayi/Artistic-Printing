import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Breadcrumb, QuoteSection } from '@/components/site/blocks'

// Phase 3 SEO page: carbonless / NCR forms (core shop specialty).
// Code-based like /guides so it needs no Firestore seed. A static route
// takes precedence over the dynamic [slug] route.
// MOCK: turnaround and minimum order are bracketed until Estevan confirms.

const SITE_URL = 'https://www.artisticprinting.com'
const SLUG = 'carbonless-forms-printing-los-angeles'

export const metadata: Metadata = {
  title: 'Carbonless NCR Form Printing in Los Angeles',
  description:
    'Custom 2, 3 and 4 part carbonless (NCR) forms printed in Los Angeles. Numbered, padded, booked or snap-set for clinics, restaurants, auto shops and contractors. Free LA delivery.',
  alternates: { canonical: `/${SLUG}` },
  openGraph: {
    title: 'Carbonless NCR Form Printing in Los Angeles',
    description: 'Custom 2, 3 and 4 part carbonless forms, numbered and padded or booked. Printed on Pico Blvd since 1995.',
    url: `${SITE_URL}/${SLUG}`,
    type: 'website',
  },
}

const PARTS = [
  { part: 'Part 1', color: '#FFFFFF', name: 'White.', body: 'The original, top sheet.', note: 'Stays with you', indent: 0 },
  { part: 'Part 2', color: 'var(--ap-canary)', name: 'Canary.', body: 'Often the customer copy.', note: 'Goes home', indent: 24 },
  { part: 'Part 3', color: 'var(--ap-pink)', name: 'Pink.', body: 'Often the file copy.', note: 'Gets filed', indent: 48 },
  { part: 'Part 4', color: 'var(--ap-goldenrod)', name: 'Goldenrod.', body: 'For a fourth party.', note: 'Optional', indent: 72 },
]

const SPECS = [
  { label: 'Sizes', value: '8.5 x 11 letter, 8.5 x 14 legal, 5.5 x 8.5 half letter, 4.25 x 5.5 quarter, custom' },
  { label: 'Paper', value: 'CB top, CFB middle, CF bottom sheets in white, canary, pink and goldenrod' },
  { label: 'Ink', value: 'Black, two color, or full color on the top sheet' },
  { label: 'Numbering', value: 'Sequential, usually in red, any start number' },
  { label: 'Finishing', value: 'Perforation, hole drilling, padding, books with covers' },
  { label: 'Glue edge', value: 'Top or left edge, chosen by how the sets are torn off and filed' },
  { label: 'Turnaround', value: 'Most reorders 24 to 48 hrs [confirm]', hi: true },
  { label: 'Minimum', value: '[Confirm with Estevan]', hi: true },
]

const FORMATS = [
  { name: 'Padded', body: 'Sets glued along one edge into a pad, usually 50 sets with a chipboard back. Tear off one set at a time. The everyday choice for a front desk.' },
  { name: 'Booked', body: 'Bound into a book with a cover, so the office copies stay together in order. Pairs well with numbering for receipts and tickets.' },
  { name: 'Snap-set', body: 'Every part of a set joined at a perforated stub. Fill it in, snap the stub, hand over the copies.' },
]

const WHO = [
  { name: 'Clinics', body: 'Referral slips, lab requisitions, sign-in and consent sets', href: '/healthcare-printing-los-angeles' },
  { name: 'Restaurants', body: 'Guest checks, order pads, catering and delivery tickets', href: '/hospitality-printing-los-angeles' },
  { name: 'Auto service', body: 'Repair orders, inspection sheets, work orders', href: '/automotive-printing-los-angeles' },
  { name: 'Contractors', body: 'Invoices, estimates, delivery receipts, job tickets', href: '/contact' },
]

const FAQS = [
  { q: 'What does NCR mean?', a: 'No Carbon Required. Each sheet is coated so writing on the top copy transfers to the sheets underneath, with no carbon paper in between.' },
  { q: 'How many parts do I need?', a: 'One copy for every person who keeps the form. Customer plus office is two part; add a third for a file or another department.' },
  { q: 'What sizes do carbonless forms come in?', a: 'The common sizes are 8.5 x 11 letter, 5.5 x 8.5 half letter and 4.25 x 5.5 quarter letter, with 8.5 x 14 legal for longer forms. Custom sizes can be cut to fit a clipboard, register or envelope.' },
  { q: 'How do I order carbonless forms?', a: 'Call (323) 939-8911, send your current form or a phone photo of it through the quote form on this page, or drop it off at 5878 W Pico Blvd. Tell us the size, number of parts, quantity and whether you want the sets numbered, padded or booked.' },
  { q: 'Can you number each set?', a: 'Yes. Tell us the starting number and every set is numbered in sequence, so a missing receipt or ticket is easy to spot.' },
  { q: 'Can I run carbonless forms through my office printer?', a: 'Only if they are made on laser-compatible carbonless stock and supplied as loose collated sets. Padding glue and book bindings will not feed through a printer.' },
  { q: 'Is there a minimum order?', a: '[Confirm minimum quantity with Estevan.]' },
]

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Carbonless NCR form printing',
    serviceType: 'NCR Carbonless Forms',
    url: `${SITE_URL}/${SLUG}`,
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: { '@type': 'City', name: 'Los Angeles' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Carbonless form formats',
      itemListElement: FORMATS.map((f) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${f.name} carbonless forms` } })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.filter((f) => !f.a.startsWith('[')).map((f) => ({
      '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
]

export default function CarbonlessPage() {
  return (
    <main className="ap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section style={{ background: 'var(--ap-canary)', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-g-hero">
          <div className="ap-wrap" style={{ width: '100%', maxWidth: 'none', margin: 0, paddingTop: 48, paddingBottom: 64, display: 'flex', flexDirection: 'column', gap: 48 }}>
            <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Carbonless forms' }]} />
            <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(64px, 10vw, 168px)' }}>
              Carbonless<br />forms<br /><span className="ap-tape" style={{ fontSize: '0.5em' }}>2, 3 and 4 part</span>
            </h1>
            <div>
              <p style={{ margin: '0 0 32px', maxWidth: 520, fontSize: 19, fontWeight: 500 }}>
                Our most-ordered job. NCR sets for clinics, restaurants, auto shops and contractors in Los Angeles. Numbered, padded or bound into books, and delivered free across LA.
              </p>
              <p style={{ margin: '0 0 32px', maxWidth: 520, fontSize: 16, fontWeight: 500 }}>
                To order, call (323) 939-8911, send your current form or a phone photo of it through the quote form below, or drop it off at 5878 W Pico Blvd.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link href="#quote" className="ap-btn ap-btn-k">Quote my forms</Link>
                <Link href="#old-form" className="ap-btn ap-btn-o">I only have a paper copy</Link>
              </div>
            </div>
          </div>
          <div className="ap-hero-img" style={{ borderLeft: '2px solid var(--ap-k)', minHeight: 680, position: 'relative', overflow: 'hidden' }}>
            <Image src="/images/carbonless-sets.jpg" alt="Stack of multi-part sheets with colored edges" fill priority sizes="(max-width: 980px) 100vw, 42vw" className="ap-photo" />
            <p className="ap-lab" style={{ position: 'absolute', left: 0, bottom: 0, margin: 0, background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: '12px 18px' }}>Fig. 1 / Three part sets, padded</p>
          </div>
        </div>
      </section>

      {/* ANATOMY + SPEC */}
      <section style={{ padding: '110px 0 120px' }}>
        <div className="ap-wrap ap-g-split">
          <div>
            <p className="ap-lab" style={{ margin: '0 0 18px' }}>Anatomy of a set</p>
            <h2 className="ap-d" style={{ margin: '0 0 40px', fontSize: 'clamp(52px, 6vw, 100px)' }}>One write, every copy.</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {PARTS.map((p) => (
                <div key={p.part} className="ap-part" style={{ background: p.color, marginLeft: `min(${p.indent}px, ${p.indent / 8}vw)` }}>
                  <span className="ap-d" style={{ fontSize: 40 }}>{p.part}</span>
                  <span><b>{p.name}</b> {p.body}</span>
                  <span className="ap-lab ap-hide-xs" style={{ fontWeight: 500 }}>{p.note}</span>
                </div>
              ))}
            </div>
            <p style={{ margin: '20px 0 0', fontWeight: 500 }}>The usual order. You can pick any colors and any order.</p>
          </div>
          <div>
            <p className="ap-lab" style={{ margin: '0 0 18px' }}>Spec sheet</p>
            <dl className="ap-grid ap-cols-2" style={{ margin: 0 }}>
              {SPECS.map((s) => (
                <div key={s.label} style={{ padding: 24, background: s.hi ? 'var(--ap-canary)' : undefined }}>
                  <dt className="ap-lab" style={{ margin: '0 0 10px', fontWeight: 600 }}>{s.label}</dt>
                  <dd style={{ margin: 0, fontWeight: 500 }}>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* FORMATS */}
      <section style={{ padding: '0 0 120px' }}>
        <div className="ap-wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 24, marginBottom: 36 }}>
            <h2 className="ap-d" style={{ margin: 0, fontSize: 'clamp(52px, 6vw, 100px)' }}>Three ways to bind them</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
              <Link href="/guides/ncr-carbonless-forms-how-many-parts" className="ap-link">Guide: 2, 3 or 4 part?</Link>
              <Link href="/guides/padded-vs-booked-vs-snap-set-carbonless-forms" className="ap-link">Read the guide: padded vs booked vs snap-set</Link>
            </div>
          </div>
          <div className="ap-grid ap-cols-3">
            {FORMATS.map((f) => (
              <div key={f.name} style={{ padding: 32 }}>
                <h3 className="ap-d" style={{ margin: '0 0 14px', fontSize: 52 }}>{f.name}</h3>
                <p style={{ margin: 0, fontWeight: 500 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO */}
      <section style={{ background: 'var(--ap-pink)', borderTop: '2px solid var(--ap-k)', borderBottom: '2px solid var(--ap-k)', padding: '110px 0 120px' }}>
        <div className="ap-wrap">
          <h2 className="ap-d" style={{ margin: '0 0 36px', fontSize: 'clamp(52px, 6vw, 100px)' }}>Who orders them</h2>
          <div className="ap-grid ap-cols-4">
            {WHO.map((w) => (
              <Link key={w.name} href={w.href} className="ap-cell" style={{ padding: 24, textDecoration: 'none', display: 'block' }}>
                <h3 className="ap-d" style={{ margin: '0 0 12px', fontSize: 44 }}>{w.name}</h3>
                <p style={{ margin: 0, fontWeight: 500 }}>{w.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OLD FORM */}
      <section id="old-form" style={{ background: 'var(--ap-k)', color: 'var(--ap-paper)', borderBottom: '2px solid var(--ap-k)', scrollMarginTop: 100 }}>
        <div className="ap-g-half">
          <div style={{ minHeight: 480, position: 'relative', overflow: 'hidden' }}>
            <Image src="/images/paper-stack.jpg" alt="Stack of printed sheets" fill sizes="(max-width: 980px) 100vw, 50vw" className="ap-photo" style={{ filter: 'grayscale(1) contrast(1.1)' }} />
          </div>
          <div style={{ padding: 'clamp(40px, 6vw, 96px) clamp(20px, 6vw, 96px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p className="ap-lab" style={{ margin: '0 0 22px' }}><span className="ap-tag" style={{ background: 'var(--ap-y)', color: 'var(--ap-k)' }}>Still photocopying it?</span></p>
            <h2 className="ap-d" style={{ margin: '0 0 24px', fontSize: 'clamp(48px, 5.4vw, 92px)' }}>Bring us the old form. We set it again, clean.</h2>
            <p style={{ margin: '0 0 36px', color: 'var(--ap-muted)', maxWidth: 520 }}>
              Plenty of offices run on a form copied so many times the lines are fuzzy. Drop it off on Pico or send a phone photo. We retype it, send a proof, and print a sharp multi-part version.
            </p>
            <div><Link href="#quote" className="ap-btn ap-btn-p">Send us your form</Link></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '110px 0 120px' }}>
        <div className="ap-wrap ap-g-svc">
          <h2 className="ap-d" style={{ margin: 0, fontSize: 'clamp(52px, 6vw, 100px)' }}>Questions we get</h2>
          <div className="ap-faq" style={{ border: '2px solid var(--ap-k)', borderBottom: 0 }}>
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <span className="ap-d" style={{ fontSize: 'clamp(28px, 2.6vw, 36px)', lineHeight: 1 }}>{f.q}</span>
                  <span className="ap-d ap-plus" aria-hidden="true" style={{ fontSize: 36 }}>+</span>
                </summary>
                <p style={{ margin: 0, padding: '18px 24px 24px', fontWeight: 500, maxWidth: '62ch' }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section style={{ background: 'var(--ap-goldenrod)', borderTop: '2px solid var(--ap-k)', padding: '100px 0' }}>
        <div className="ap-wrap" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 40 }}>
          <h2 className="ap-d" style={{ margin: 0, fontSize: 'clamp(56px, 7.6vw, 128px)', maxWidth: '11ch' }}>Ready when your stack runs low.</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link href="#quote" className="ap-btn ap-btn-k">Get a quote</Link>
            <a href="tel:+13239398911" className="ap-btn ap-btn-o">(323) 939-8911</a>
          </div>
        </div>
      </section>

      <QuoteSection title="Quote your forms." intro="Send the form you use now, or tell us the size, parts and quantity. We reply within one business day." defaultService="Carbonless forms" />
    </main>
  )
}
