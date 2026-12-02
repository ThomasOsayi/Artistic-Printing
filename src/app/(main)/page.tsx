import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ACCOUNT_FEATURES, CASE_STUDY, CONTACT, INDUSTRIES, PROOF_LINE, SERVICES,
} from '@/lib/site-content'
import {
  ClientsList, DeliveryArea, GuidesStrip, ProofLine, QuoteSection, SectionHead, WorkGrid,
} from '@/components/site/blocks'

export const metadata: Metadata = {
  title: { absolute: 'Commercial Printing Company Los Angeles | Artistic Printing' },
  description:
    'Family-owned commercial printer on Pico Blvd since 1995. Carbonless forms, business cards, brochures, banners, wallpapers and posters. Free LA delivery, most jobs in 24 to 48 hours.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Commercial Printing Company in Los Angeles | Artistic Printing',
    description:
      'Digital, offset and large format printing on Pico Blvd since 1995. Carbonless forms, business cards, brochures, banners, wallpapers and posters.',
  },
}

export default function HomePage() {
  return (
    <main className="ap">
      {/* ─── HERO ─── */}
      <section style={{ background: 'var(--ap-y)', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-g-hero">
          <div className="ap-wrap" style={{ width: '100%', maxWidth: 'none', margin: 0, paddingTop: 72, paddingBottom: 64, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 48 }}>
            <p className="ap-lab" style={{ margin: 0 }}>Commercial printing / {CONTACT.street}, Los Angeles</p>
            <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(64px, 10.6vw, 176px)' }}>
              Forms. Menus. Signs.<br />Printed on Pico<br /><span className="ap-tape">since 1995.</span>
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 32 }}>
              <p style={{ margin: 0, maxWidth: 470, fontSize: 19, fontWeight: 500 }}>
                A family shop printing the paperwork Los Angeles runs on. Digital, offset and large format under one roof. Most jobs done in 24 to 48 hours and delivered free across LA.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link href="#quote" className="ap-btn ap-btn-k">Get a quote</Link>
                <Link href="#work" className="ap-btn ap-btn-o">See the work</Link>
              </div>
            </div>
          </div>
          <div className="ap-hero-img" style={{ borderLeft: '2px solid var(--ap-k)', minHeight: 760, position: 'relative', overflow: 'hidden', background: 'var(--ap-k)' }}>
            <Image src="/images/forms.jpg" alt="Multi-part forms and notepads on a desk" fill priority sizes="(max-width: 980px) 100vw, 42vw" className="ap-photo" />
            <p className="ap-lab" style={{ position: 'absolute', left: 0, bottom: 0, margin: 0, background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: '12px 18px' }}>
              Fig. 1 / Carbonless forms, our most-ordered job
            </p>
          </div>
        </div>
      </section>

      <ProofLine items={PROOF_LINE} />

      {/* ─── CASE STUDY (proof first) ─── */}
      <section style={{ padding: '100px 0', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap ap-g-split" style={{ alignItems: 'center' }}>
          <div>
            <p className="ap-lab" style={{ margin: '0 0 22px' }}><span className="ap-tag" style={{ background: 'var(--ap-c)' }}>Case study</span></p>
            <h2 className="ap-d" style={{ margin: '0 0 24px', fontSize: 'clamp(48px, 5.4vw, 88px)' }}>{CASE_STUDY.heading}</h2>
            <p style={{ margin: '0 0 28px', maxWidth: 560, fontWeight: 500 }}>{CASE_STUDY.body}</p>
          </div>
          <div className="ap-grid ap-cols-2">
            {CASE_STUDY.stats.map((s) => (
              <div key={s.label} style={{ padding: 28 }}>
                <p className="ap-d" style={{ margin: 0, fontSize: 'clamp(56px, 6vw, 88px)' }}>{s.value}</p>
                <p className="ap-lab" style={{ margin: '10px 0 0', fontWeight: 600 }}>{s.label}</p>
              </div>
            ))}
            <blockquote style={{ gridColumn: '1 / -1', margin: 0, padding: 28, background: 'var(--ap-k)', color: 'var(--ap-paper)' }}>
              <p style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 500 }}>“{CASE_STUDY.quote}”</p>
              <p className="ap-lab" style={{ margin: 0, fontWeight: 500, color: 'var(--ap-y)' }}>{CASE_STUDY.attribution}</p>
            </blockquote>
          </div>
        </div>
      </section>

      <WorkGrid intro="Real jobs, shot flat. Forms for clinics, menus for restaurants, signs for showrooms. Tap a piece to see the service." />

      {/* ─── SERVICES ─── */}
      <section id="services" style={{ background: 'var(--ap-c)', borderTop: '2px solid var(--ap-k)', borderBottom: '2px solid var(--ap-k)', padding: '110px 0 120px' }}>
        <div className="ap-wrap ap-g-svc">
          <div>
            <p className="ap-lab" style={{ margin: '0 0 20px' }}>Services</p>
            <h2 className="ap-d" style={{ margin: '0 0 28px', fontSize: 'clamp(52px, 5vw, 84px)' }}>Everything on paper. One roof.</h2>
            <p style={{ margin: '0 0 28px', maxWidth: 360, fontWeight: 500 }}>
              Digital, offset and large format presses on Pico. Your job never leaves the building, and you always know who is printing it.
            </p>
            <Link href="/services" className="ap-btn ap-btn-k">All services</Link>
          </div>
          <div style={{ borderBottom: '2px solid var(--ap-k)' }}>
            {SERVICES.map((s) => (
              <Link key={s.name} href={s.href} className="ap-svc">
                <span className="ap-d" style={{ fontSize: 'clamp(36px, 4.6vw, 76px)' }}>{s.name}</span>
                <span className="ap-lab" style={{ fontWeight: 600 }}>{s.spec}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BUSINESS ACCOUNTS ─── */}
      <section id="accounts" style={{ padding: '110px 0 120px', borderBottom: '2px solid var(--ap-k)', scrollMarginTop: 100 }}>
        <div className="ap-wrap">
          <SectionHead
            kicker="For offices that order every month"
            title="Business accounts"
            aside={
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link href="#quote" className="ap-btn ap-btn-k">Open an account</Link>
                <Link href="#quote" className="ap-btn ap-btn-o">Reorder a form</Link>
              </div>
            }
          />
          <div className="ap-grid ap-cols-4">
            {ACCOUNT_FEATURES.map((f) => (
              <div key={f.title} style={{ padding: 28, background: f.highlight ? 'var(--ap-y)' : 'var(--ap-paper)' }}>
                <p className="ap-d" style={{ margin: '0 0 14px', fontSize: 40, lineHeight: 0.95 }}>{f.title}</p>
                <p style={{ margin: 0, fontWeight: 500 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHO WE SERVE ─── */}
      <section id="industries" style={{ padding: '110px 0 120px', borderBottom: '2px solid var(--ap-k)', scrollMarginTop: 100 }}>
        <div className="ap-wrap ap-g-split">
          <div>
            <p className="ap-lab" style={{ margin: '0 0 18px' }}>Who we serve</p>
            <h2 className="ap-d" style={{ margin: '0 0 40px', fontSize: 'clamp(52px, 6.4vw, 108px)' }}>Four industries, thirty years of their paperwork.</h2>
            <div style={{ borderBottom: '2px solid var(--ap-k)' }}>
              {INDUSTRIES.map((ind) => (
                <Link key={ind.name} href={ind.href} className="ap-row-link">
                  <span className="ap-d" style={{ fontSize: 'clamp(48px, 4.4vw, 64px)' }}>{ind.name}</span>
                  <span style={{ fontWeight: 500 }}>{ind.desc}</span>
                </Link>
              ))}
            </div>
          </div>
          <div style={{ border: '2px solid var(--ap-k)', overflow: 'hidden', alignSelf: 'stretch', minHeight: 520, position: 'relative' }}>
            <Image src="/images/press.jpg" alt="Press operator at work in a print shop" fill sizes="(max-width: 980px) 100vw, 45vw" className="ap-photo" style={{ objectPosition: '60% 50%' }} />
          </div>
        </div>
      </section>

      {/* ─── ACCOUNT TEAM ─── */}
      <section style={{ background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: '100px 0', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap ap-g-split" style={{ alignItems: 'center' }}>
          <div>
            <p className="ap-lab" style={{ margin: '0 0 18px', color: 'var(--ap-y)' }}>Meet your account team</p>
            <h2 className="ap-d" style={{ margin: '0 0 24px', fontSize: 'clamp(48px, 5.6vw, 92px)' }}>The people on the phone run the press.</h2>
            <p style={{ margin: '0 0 32px', maxWidth: 540, color: 'var(--ap-muted)' }}>
              No call center, no ticket queue. Estevan and Kassa quote your job, proof it and make sure it ships. Stop by {CONTACT.street}: {CONTACT.hours}.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a href={CONTACT.phoneHref} className="ap-btn ap-btn-p">Call {CONTACT.phone}</a>
              <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="ap-btn ap-btn-ghost-light">Get directions</a>
            </div>
          </div>
          {/* MOCK: replace with a real photo of Estevan and Kassa at the press. */}
          <div style={{ aspectRatio: '4 / 3', border: '2px dashed var(--ap-paper)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center' }}>
            <p className="ap-lab" style={{ margin: 0, fontWeight: 500, lineHeight: 1.8 }}>[Photo: Estevan and Kassa at the press,<br />shot at the shop on Pico]</p>
          </div>
        </div>
      </section>

      <ClientsList />
      <DeliveryArea />
      <GuidesStrip />
      <QuoteSection />
    </main>
  )
}
