import Link from 'next/link'
import Image from 'next/image'
import { Breadcrumb, ClientsList, DeliveryArea, QuoteSection } from '@/components/site/blocks'
import { CONTACT } from '@/lib/site-content'

// Metadata lives in ./layout.tsx.
// Removed from the old page: the 2010 founding date and timeline (conflicted
// with 1995), and unverified stats (10M+ prints, 500+ businesses, 5,000 sq ft).
// The timeline returns once Estevan sends real milestone dates.
// MOCK: team roles carried over from the old page, marked [confirm].

const TEAM = [
  { name: 'Estevan', role: '[Confirm role]' },
  { name: 'Kassa', role: 'Business development [confirm]' },
  { name: 'Marcel', role: 'Marketing [confirm]' },
  { name: 'João Serro', role: 'Graphic & web design consultant [confirm]' },
]

const VALUES = [
  { title: 'Checked before it leaves', body: 'Every job is inspected on the shop floor before it is packed. If it is not right, it does not go out.' },
  { title: 'On the date we said', body: 'We give you a real date and keep it. Free pickup and delivery anywhere in Los Angeles.' },
  { title: 'Fair, clear pricing', body: 'Competitive rates with no hidden fees. A transparent quote every time.' },
]

export default function AboutPage() {
  return (
    <main className="ap">
      <section style={{ background: 'var(--ap-pink)', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-g-hero">
          <div className="ap-wrap" style={{ width: '100%', maxWidth: 'none', margin: 0, paddingTop: 48, paddingBottom: 64, display: 'flex', flexDirection: 'column', gap: 40 }}>
            <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
            <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(60px, 9vw, 152px)' }}>A family print shop on Pico <span className="ap-tape">since 1995.</span></h1>
            <p style={{ margin: 0, maxWidth: 560, fontSize: 19, fontWeight: 500 }}>
              Family owned and operated, printing for Los Angeles businesses with a personal touch that big print chains cannot match.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/portfolio" className="ap-btn ap-btn-k">See the work</Link>
              <Link href="#quote" className="ap-btn ap-btn-o">Get a quote</Link>
            </div>
          </div>
          <div className="ap-hero-img" style={{ borderLeft: '2px solid var(--ap-k)', minHeight: 620, position: 'relative', overflow: 'hidden' }}>
            <Image src="/images/press.jpg" alt="Press operator at work in a print shop" fill priority sizes="(max-width: 980px) 100vw, 42vw" className="ap-photo" style={{ objectPosition: '60% 50%' }} />
          </div>
        </div>
      </section>

      {/* STORY */}
      <section style={{ padding: '110px 0 120px', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap ap-g-svc">
          <div>
            <p className="ap-lab" style={{ margin: '0 0 18px' }}>Our story</p>
            <h2 className="ap-d" style={{ margin: 0, fontSize: 'clamp(48px, 5.4vw, 92px)' }}>From a small shop to a full press room.</h2>
          </div>
          <div style={{ fontSize: 20, fontWeight: 500, display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 760 }}>
            <p style={{ margin: 0 }}>Artistic Printing Company started with a simple idea: give Los Angeles businesses great printing and people who pick up the phone.</p>
            <p style={{ margin: 0 }}>What began as a small shop on Pico Boulevard is now a full-service commercial printer for healthcare systems, dealerships, restaurants and schools across the city.</p>
            <p style={{ margin: 0 }}>We pair digital and offset presses with old-fashioned attention to detail. Every job gets the same care, whether it is 100 business cards or 100,000 hospital forms.</p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section style={{ background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: '110px 0 120px', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap">
          <p className="ap-lab" style={{ margin: '0 0 18px', color: 'var(--ap-y)' }}>The people behind the press</p>
          <h2 className="ap-d" style={{ margin: '0 0 40px', fontSize: 'clamp(48px, 5.4vw, 92px)' }}>Meet the team</h2>
          <div style={{ display: 'grid', borderLeft: '2px solid var(--ap-paper)', borderTop: '2px solid var(--ap-paper)' }} className="ap-cols-4">
            {TEAM.map((m, i) => (
              <div key={m.name} style={{ borderRight: '2px solid var(--ap-paper)', borderBottom: '2px solid var(--ap-paper)', padding: 28 }}>
                {/* MOCK: swap the initial block for a real portrait. */}
                <div aria-hidden="true" className="ap-d" style={{ width: 88, height: 88, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, background: ['var(--ap-c)', '#FF5CAD', 'var(--ap-y)', 'var(--ap-paper)'][i % 4], color: 'var(--ap-k)', marginBottom: 22 }}>{m.name[0]}</div>
                <h3 className="ap-d" style={{ margin: '0 0 8px', fontSize: 44 }}>{m.name}</h3>
                <p className="ap-lab" style={{ margin: 0, fontWeight: 500, color: 'var(--ap-muted)' }}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ padding: '110px 0 120px', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap">
          <h2 className="ap-d" style={{ margin: '0 0 40px', fontSize: 'clamp(48px, 5.4vw, 92px)' }}>How we work</h2>
          <div className="ap-grid ap-cols-3">
            {VALUES.map((v, i) => (
              <div key={v.title} style={{ padding: 32, background: i === 0 ? 'var(--ap-y)' : undefined }}>
                <h3 className="ap-d" style={{ margin: '0 0 14px', fontSize: 'clamp(34px, 3vw, 44px)', lineHeight: 0.95 }}>{v.title}</h3>
                <p style={{ margin: 0, fontWeight: 500 }}>{v.body}</p>
              </div>
            ))}
          </div>
          <p style={{ margin: '32px 0 0', fontWeight: 500 }}>
            Visit the shop at {CONTACT.street}, {CONTACT.cityLine}. {CONTACT.hours}.
          </p>
        </div>
      </section>

      <ClientsList />
      <DeliveryArea />
      <div style={{ height: 110 }} />
      <QuoteSection />
    </main>
  )
}
