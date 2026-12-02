import { Breadcrumb } from '@/components/site/blocks'
import { QuoteForm } from '@/components/quote-form'
import { CONTACT } from '@/lib/site-content'

// Metadata lives in ./layout.tsx.

const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7676095183584!2d-118.36519492357064!3d34.04786501815756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b9143f5c9d2f%3A0x7c0f2c5e7f1b8e4a!2s5878%20W%20Pico%20Blvd%2C%20Los%20Angeles%2C%20CA%2090019!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus'

const METHODS = [
  { label: 'Call', value: CONTACT.phone, sub: CONTACT.hours, href: CONTACT.phoneHref, bg: 'var(--ap-y)' },
  { label: 'Email', value: CONTACT.email, sub: 'We reply within one business day', href: `mailto:${CONTACT.email}`, bg: 'var(--ap-paper)' },
  { label: 'Visit', value: CONTACT.street, sub: CONTACT.cityLine, href: CONTACT.mapsUrl, bg: 'var(--ap-paper)', external: true },
]

const FAQS = [
  { q: 'How quickly can I get my order?', a: 'Most orders are completed within 24 to 48 hours. Rush orders are available for same-day or next-day delivery. Call us for time-sensitive projects.' },
  { q: 'Do you offer free delivery?', a: 'Yes. We offer free pickup and delivery anywhere in the Los Angeles area for orders over $100.' },
  { q: 'What file formats do you accept?', a: 'PDF, AI, PSD, INDD, JPG, PNG and most common design formats. Our team can help with file preparation if needed.' },
  { q: 'Can you help with design?', a: 'Yes. Our in-house designers can create or refine your artwork. Design services start at $50 per hour.' },
  { q: 'What is your minimum order quantity?', a: 'Minimums vary by product. Business cards start at 250, flyers at 100, and large format has no minimum. Call us for specifics.' },
]

export default function ContactPage() {
  return (
    <main className="ap">
      <section style={{ background: 'var(--ap-y)', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap" style={{ paddingTop: 48, paddingBottom: 72, display: 'flex', flexDirection: 'column', gap: 40 }}>
          <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
          <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(64px, 10vw, 168px)' }}>Talk to the shop.</h1>
          <p style={{ margin: 0, maxWidth: 560, fontSize: 19, fontWeight: 500 }}>
            Call, email or stop by Pico Blvd. Or fill in the job ticket below and we will reply within one business day with a price and a timeline.
          </p>
        </div>
      </section>

      <section style={{ borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-grid ap-cols-3" style={{ borderLeft: 0, borderTop: 0 }}>
          {METHODS.map((m) => (
            <a key={m.label} href={m.href} {...(m.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="ap-cell" style={{ padding: '36px 40px', background: m.bg, textDecoration: 'none', display: 'block' }}>
              <p className="ap-lab" style={{ margin: '0 0 14px' }}>{m.label}</p>
              {m.label === 'Email'
                ? <p style={{ margin: '0 0 10px', fontSize: 'clamp(19px, 1.7vw, 24px)', fontWeight: 700, overflowWrap: 'anywhere', lineHeight: 1.2 }}>{m.value}</p>
                : <p className="ap-d" style={{ margin: '0 0 10px', fontSize: 'clamp(30px, 3vw, 44px)', lineHeight: 0.95 }}>{m.value}</p>}
              <p style={{ margin: 0, fontWeight: 500 }}>{m.sub}</p>
            </a>
          ))}
        </div>
      </section>

      <section id="quote" style={{ padding: '110px 0 120px', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap ap-g-quote">
          <div>
            <h2 className="ap-d" style={{ margin: '0 0 24px', fontSize: 'clamp(52px, 6vw, 100px)' }}>Get a quote in one business day.</h2>
            <p style={{ margin: '0 0 32px', maxWidth: 420, fontWeight: 500 }}>100 business cards or 100,000 forms. Tell us what you need, or bring the job to the counter.</p>
            <div style={{ border: '2px solid var(--ap-k)', position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden' }}>
              <iframe
                src={MAP_EMBED}
                title="Map to Artistic Printing, 5878 W Pico Blvd"
                style={{ border: 0, position: 'absolute', inset: 0, width: '100%', height: '100%' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p style={{ margin: '14px 0 0' }}><a className="ap-link" href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</a></p>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section style={{ padding: '110px 0 120px' }}>
        <div className="ap-wrap ap-g-svc">
          <h2 className="ap-d" style={{ margin: 0, fontSize: 'clamp(52px, 6vw, 100px)' }}>Questions we get</h2>
          <div className="ap-faq" style={{ border: '2px solid var(--ap-k)', borderBottom: 0 }}>
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <span className="ap-d" style={{ fontSize: 'clamp(26px, 2.4vw, 34px)', lineHeight: 1 }}>{f.q}</span>
                  <span className="ap-d ap-plus" aria-hidden="true" style={{ fontSize: 36 }}>+</span>
                </summary>
                <p style={{ margin: 0, padding: '18px 24px 24px', fontWeight: 500, maxWidth: '62ch' }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
