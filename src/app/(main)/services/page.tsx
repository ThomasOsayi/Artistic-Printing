import Link from 'next/link'
import Image from 'next/image'
import { Breadcrumb, ClientsList, ProofLine, QuoteSection } from '@/components/site/blocks'
import { PROOF_LINE } from '@/lib/site-content'

// Metadata lives in ./layout.tsx.
// Custom packaging and vehicle wraps were removed at the client's request (May 2026).

const CATEGORIES = [
  {
    name: 'Forms & office',
    color: 'var(--ap-canary)',
    body: 'The paperwork that keeps a front desk running: multi-part forms, letterhead and the pads people write on all day.',
    items: [
      { name: 'Carbonless NCR forms', desc: '2, 3 and 4 part, numbered', href: '/carbonless-forms-printing-los-angeles' },
      { name: 'Letterhead & envelopes', desc: 'Matching sets' },
      { name: 'Labels & stickers', desc: 'Any size, any quantity' },
      { name: 'Notepads', desc: 'Custom branded' },
    ],
  },
  {
    name: 'Commercial print',
    color: 'var(--ap-y)',
    body: 'Crisp digital and offset printing on stocks worth holding, from a box of cards to a stitched catalog.',
    items: [
      { name: 'Business cards', desc: 'Matte, gloss, soft-touch', href: '/business-card-printing-los-angeles' },
      { name: 'Brochures', desc: 'Tri-fold, bi-fold, custom', href: '/brochure-printing-los-angeles' },
      { name: 'Flyers & menus', desc: 'Text to cover stock', href: '/flyer-printing-los-angeles' },
      { name: 'Booklets & catalogs', desc: 'Saddle stitch, perfect bound' },
    ],
  },
  {
    name: 'Large format',
    color: 'var(--ap-c)',
    body: 'Indoor and outdoor graphics printed wide on paper, vinyl, fabric and rigid boards.',
    items: [
      { name: 'Banners & signs', desc: 'Vinyl, mesh, retractable', href: '/banner-printing-los-angeles' },
      { name: 'Posters', desc: 'Up to 44" wide', href: '/large-format-printing-los-angeles' },
      { name: 'Wallpapers & wall graphics', desc: 'Large format', href: '/large-format-printing-los-angeles' },
      { name: 'Trade show graphics', desc: 'Backdrops and stands' },
    ],
  },
  {
    name: 'Statements & mailing',
    color: 'var(--ap-pink)',
    body: 'Statements and letters personalized record by record, printed and mailed from the shop.',
    items: [
      { name: 'Statement printing', desc: 'Variable data', href: '/guides/statement-printing-and-mailing-how-it-works' },
      { name: 'Postcards & mailers', desc: 'Direct mail ready' },
    ],
  },
]

const CAPABILITIES = [
  ['High-speed B&W copies', 'Volume printing'],
  ['Full-color copies', 'Vibrant output'],
  ['Digital printing', 'Quick turnaround'],
  ['Offset printing', 'Large runs'],
  ['1 to 4 color printing', 'Spot colors'],
  ['Large format', 'Up to 44" wide'],
  ['Bindery', 'Cut, fold, stitch, pad'],
  ['Graphic design', 'In-house support'],
]

const STEPS = [
  ['Tell us the job', 'Call, email a file, or use the quote form.'],
  ['Quote and proof', 'Price within one business day, then a proof to approve.'],
  ['Production', 'We print on the right press for the run.'],
  ['Delivery', 'Free pickup or delivery anywhere in LA.'],
]

export default function ServicesPage() {
  return (
    <main className="ap">
      {/* HERO */}
      <section style={{ background: 'var(--ap-c)', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-g-hero">
          <div className="ap-wrap" style={{ width: '100%', maxWidth: 'none', margin: 0, paddingTop: 48, paddingBottom: 64, display: 'flex', flexDirection: 'column', gap: 40 }}>
            <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
            <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(60px, 9vw, 152px)' }}>Printing services<br />in Los Angeles</h1>
            <p style={{ margin: 0, maxWidth: 540, fontSize: 19, fontWeight: 500 }}>
              Digital, offset and large format under one roof on Pico Blvd. Healthcare forms, NCR carbonless, business cards, brochures, banners, wallpapers and posters. Most orders in 24 to 48 hours.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="#quote" className="ap-btn ap-btn-k">Get a quote</Link>
              <a href="tel:+13239398911" className="ap-btn ap-btn-o">(323) 939-8911</a>
            </div>
          </div>
          <div className="ap-hero-img" style={{ borderLeft: '2px solid var(--ap-k)', minHeight: 620, position: 'relative', overflow: 'hidden' }}>
            <Image src="/images/banner.jpg" alt="Banner coming off a wide format printer" fill priority sizes="(max-width: 980px) 100vw, 42vw" className="ap-photo" />
            <p className="ap-lab" style={{ position: 'absolute', left: 0, bottom: 0, margin: 0, background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: '12px 18px' }}>Fig. 1 / Wide format, printed in house</p>
          </div>
        </div>
      </section>

      <ProofLine items={PROOF_LINE} />

      {/* CATEGORIES */}
      <section style={{ padding: '110px 0 120px' }}>
        <div className="ap-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 72 }}>
          {CATEGORIES.map((c) => (
            <div key={c.name} className="ap-g-svc">
              <div>
                <p className="ap-lab" style={{ margin: '0 0 16px' }}><span className="ap-tag" style={{ background: c.color, border: '2px solid var(--ap-k)' }}>{c.items.length} products</span></p>
                <h2 className="ap-d" style={{ margin: '0 0 18px', fontSize: 'clamp(48px, 5vw, 84px)' }}>{c.name}</h2>
                <p style={{ margin: 0, maxWidth: 380, fontWeight: 500 }}>{c.body}</p>
              </div>
              <div className="ap-grid ap-cols-2">
                {c.items.map((it) =>
                  'href' in it && it.href ? (
                    <Link key={it.name} href={it.href} className="ap-cell" style={{ padding: 24, textDecoration: 'none', display: 'block' }}>
                      <span className="ap-d" style={{ display: 'block', fontSize: 'clamp(30px, 2.8vw, 40px)', lineHeight: 0.95, marginBottom: 8 }}>{it.name}</span>
                      <span className="ap-lab" style={{ fontWeight: 500 }}>{it.desc} / See the page</span>
                    </Link>
                  ) : (
                    <div key={it.name} style={{ padding: 24 }}>
                      <span className="ap-d" style={{ display: 'block', fontSize: 'clamp(30px, 2.8vw, 40px)', lineHeight: 0.95, marginBottom: 8 }}>{it.name}</span>
                      <span className="ap-lab" style={{ fontWeight: 500 }}>{it.desc}</span>
                    </div>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section style={{ background: 'var(--ap-y)', borderTop: '2px solid var(--ap-k)', borderBottom: '2px solid var(--ap-k)', padding: '110px 0 120px' }}>
        <div className="ap-wrap">
          <h2 className="ap-d" style={{ margin: '0 0 40px', fontSize: 'clamp(52px, 6vw, 100px)' }}>On the shop floor</h2>
          <ul className="ap-grid ap-cols-4" style={{ listStyle: 'none', margin: 0, padding: 0, background: 'var(--ap-paper)' }}>
            {CAPABILITIES.map(([name, desc]) => (
              <li key={name} style={{ padding: 24 }}>
                <span className="ap-d" style={{ display: 'block', fontSize: 'clamp(28px, 2.4vw, 36px)', lineHeight: 0.95, marginBottom: 8 }}>{name}</span>
                <span className="ap-lab" style={{ fontWeight: 500 }}>{desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: '110px 0 120px', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap ap-g-svc">
          <div>
            <p className="ap-lab" style={{ margin: '0 0 18px', color: 'var(--ap-y)' }}>How a job runs</p>
            <h2 className="ap-d" style={{ margin: 0, fontSize: 'clamp(48px, 5.4vw, 92px)' }}>No portal. No guesswork.</h2>
          </div>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: '2px solid var(--ap-paper)' }}>
            {STEPS.map(([t, d], i) => (
              <li key={t} style={{ display: 'grid', gridTemplateColumns: '72px minmax(0, 1fr)', gap: 16, borderTop: '2px solid var(--ap-paper)', padding: '22px 0' }}>
                <span className="ap-d" style={{ fontSize: 44, color: ['var(--ap-c)', '#FF5CAD', 'var(--ap-y)'][i % 3] }}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="ap-d" style={{ margin: '0 0 6px', fontSize: 36 }}>{t}</h3>
                  <p style={{ margin: 0, color: 'var(--ap-muted)' }}>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClientsList />
      <QuoteSection />
    </main>
  )
}
