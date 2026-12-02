import Link from 'next/link'
import type { PageContent } from '@/lib/admin-data'
import { Breadcrumb, ProofLine, QuoteSection } from '@/components/site/blocks'
import { PROOF_LINE } from '@/lib/site-content'

// Process Color template for every Firestore-driven SEO page
// (industry + service). Server component: no client JS beyond the quote form.
// Field contract is unchanged (see PageContent in admin-data.ts), so the
// /admin content tools and existing Firestore docs keep working.

// Services the client asked us to remove (May 2026). Items mentioning them are
// dropped at render time as a safety net until the Firestore docs are updated
// from /admin/content-update.
const REMOVED = /packag|napkin|coaster|vehicle wrap|gift card holder|paper bag|coffee sleeve|cup sleeve/i
const keep = (...texts: (string | undefined)[]) => !texts.some((t) => t && REMOVED.test(t))

const HERO_BG = ['var(--ap-y)', 'var(--ap-c)', 'var(--ap-canary)', 'var(--ap-pink)']
function heroColor(slug: string) {
  let h = 0
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return HERO_BG[h % HERO_BG.length]
}

function s(content: PageContent, key: string): string {
  return content.sections?.[key] || ''
}

const DEFAULT_PROCESS_STEPS = [
  { title: 'Send the specs', description: 'Use the form, email a file, or call the shop.' },
  { title: 'Get a quote', description: 'Price and timeline within one business day.' },
  { title: 'Approve a proof', description: 'Nothing goes on press until you sign off.' },
  { title: 'We print it', description: 'Digital, offset or large format, finished in house.' },
  { title: 'Free delivery', description: 'Delivered anywhere in Los Angeles, or pick up on Pico.' },
]

const PARENT: Record<string, { label: string; href: string }> = {
  industry: { label: 'Who we serve', href: '/#industries' },
  service: { label: 'Services', href: '/services' },
}

function slugLabel(slug: string) {
  return slug.replace(/-los-angeles$/, '').replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase())
}

export function SeoPage({ content }: { content: PageContent }) {
  const isService = content.type === 'service'
  const parent = PARENT[content.type] ?? PARENT.service
  const heroImage = s(content, 'heroImage')
  const turnaround = s(content, 'turnaround')
  const name = content.heroBadge || content.h1

  const cards = (content.complianceCards ?? []).filter((c) => keep(c.title, c.description))
  const items = (content.printItems ?? []).filter((i) => keep(i.title, i.subtitle))
  const specs = (content.specRows ?? []).filter((r) => keep(r.value))
  const logos = content.trustLogos ?? []
  const faqs = (content.faqs ?? []).filter((f) => keep(f.question, f.answer))
  const steps = content.processSteps && content.processSteps.length > 0 ? content.processSteps : DEFAULT_PROCESS_STEPS

  const cardsHeading = isService ? s(content, 'whyHeading') : s(content, 'complianceHeading')
  const cardsKicker = isService ? s(content, 'whyEyebrow') : s(content, 'complianceEyebrow')
  const cardsSub = isService ? s(content, 'whySubtitle') : s(content, 'complianceSubtitle')

  return (
    <main className="ap">
      {/* ─── HERO ─── */}
      <section style={{ background: heroColor(content.slug), borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-g-hero">
          <div className="ap-wrap" style={{ width: '100%', maxWidth: 'none', margin: 0, paddingTop: 48, paddingBottom: 64, display: 'flex', flexDirection: 'column', gap: 40 }}>
            <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, parent, { label: content.heroBadge || slugLabel(content.slug) }]} />
            <div>
              {content.heroBadge && <p className="ap-lab" style={{ margin: '0 0 18px' }}><span className="ap-tag" style={{ background: 'var(--ap-paper)', border: '2px solid var(--ap-k)' }}>{content.heroBadge}</span></p>}
              <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(52px, 6.4vw, 112px)' }}>{content.h1}</h1>
            </div>
            <p style={{ margin: 0, maxWidth: 560, fontSize: 19, fontWeight: 500 }}>{content.heroSubtitle}</p>
            {content.heroBullets && content.heroBullets.length > 0 && (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, maxWidth: 620, borderBottom: '2px solid var(--ap-k)' }}>
                {content.heroBullets.filter((b) => keep(b)).map((b) => (
                  <li key={b} style={{ borderTop: '2px solid var(--ap-k)', padding: '10px 0', fontWeight: 600 }}>{b}</li>
                ))}
              </ul>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
              <Link href="#quote" className="ap-btn ap-btn-k">Get a quote</Link>
              <a href="tel:+13239398911" className="ap-btn ap-btn-o">(323) 939-8911</a>
              {turnaround && <span className="ap-lab" style={{ marginLeft: 8 }}>Turnaround: {turnaround}</span>}
            </div>
          </div>
          <div className="ap-hero-img" style={{ borderLeft: '2px solid var(--ap-k)', minHeight: 640, position: 'relative', overflow: 'hidden', background: 'var(--ap-k)' }}>
            {heroImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={heroImage} alt={name} className="ap-photo" style={{ position: 'absolute', inset: 0 }} />
            ) : null}
            <p className="ap-lab" style={{ position: 'absolute', left: 0, bottom: 0, margin: 0, background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: '12px 18px' }}>Fig. 1 / {name}</p>
          </div>
        </div>
      </section>

      <ProofLine items={PROOF_LINE} />

      {/* ─── WHY / WHAT THEY NEED ─── */}
      {cards.length > 0 && (
        <section style={{ padding: '110px 0 120px' }}>
          <div className="ap-wrap">
            <div className="ap-g-svc" style={{ marginBottom: 40, alignItems: 'end' }}>
              <div>
                {cardsKicker && <p className="ap-lab" style={{ margin: '0 0 18px' }}>{cardsKicker}</p>}
                <h2 className="ap-d" style={{ margin: 0, fontSize: 'clamp(48px, 5.4vw, 92px)' }}>{cardsHeading || 'What matters'}</h2>
              </div>
              {cardsSub && <p style={{ margin: 0, maxWidth: 560, fontWeight: 500 }}>{cardsSub}</p>}
            </div>
            <div className={`ap-grid ${cards.length % 3 === 0 ? 'ap-cols-3' : 'ap-cols-2'}`}>
              {cards.map((c, i) => (
                <div key={c.title} style={{ padding: 32, background: i === 0 ? 'var(--ap-y)' : undefined }}>
                  <h3 className="ap-d" style={{ margin: '0 0 14px', fontSize: 'clamp(34px, 3vw, 44px)', lineHeight: 0.95 }}>{c.title}</h3>
                  <p style={{ margin: 0, fontWeight: 500 }}>{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── SPEC SHEET (services) ─── */}
      {specs.length > 0 && (
        <section style={{ padding: cards.length ? '0 0 120px' : '110px 0 120px' }}>
          <div className="ap-wrap ap-g-svc">
            <div>
              <p className="ap-lab" style={{ margin: '0 0 18px' }}>{s(content, 'specEyebrow') || 'Spec sheet'}</p>
              <h2 className="ap-d" style={{ margin: '0 0 20px', fontSize: 'clamp(48px, 5.4vw, 92px)' }}>{s(content, 'specHeading') || 'The spec sheet'}</h2>
              {s(content, 'specIntro') && <p style={{ margin: 0, maxWidth: 380, fontWeight: 500 }}>{s(content, 'specIntro')}</p>}
            </div>
            <dl className="ap-grid ap-cols-2" style={{ margin: 0 }}>
              {specs.map((r) => (
                <div key={r.label} style={{ padding: 24 }}>
                  <dt className="ap-lab" style={{ margin: '0 0 10px', fontWeight: 600 }}>{r.label}</dt>
                  <dd style={{ margin: 0, fontWeight: 500 }}>{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* ─── WHAT WE PRINT ─── */}
      {items.length > 0 && (
        <section style={{ background: 'var(--ap-c)', borderTop: '2px solid var(--ap-k)', borderBottom: '2px solid var(--ap-k)', padding: '110px 0 120px' }}>
          <div className="ap-wrap">
            <div className="ap-g-svc" style={{ marginBottom: 40, alignItems: 'end' }}>
              <div>
                <p className="ap-lab" style={{ margin: '0 0 18px' }}>{s(content, 'printEyebrow') || 'What we print'}</p>
                <h2 className="ap-d" style={{ margin: 0, fontSize: 'clamp(48px, 5.4vw, 92px)' }}>{s(content, 'printHeading') || 'What we print'}</h2>
              </div>
              {s(content, 'printIntro') && <p style={{ margin: 0, maxWidth: 560, fontWeight: 500 }}>{s(content, 'printIntro')}</p>}
            </div>
            <ul className="ap-grid ap-cols-3" style={{ listStyle: 'none', margin: 0, padding: 0, background: 'var(--ap-paper)' }}>
              {items.map((it) => (
                <li key={it.title} style={{ padding: 24 }}>
                  <h3 className="ap-d" style={{ margin: '0 0 8px', fontSize: 'clamp(30px, 2.6vw, 38px)', lineHeight: 0.95 }}>{it.title}</h3>
                  <p className="ap-lab" style={{ margin: 0, fontWeight: 500 }}>{it.subtitle}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ─── TRUSTED BY ─── */}
      {logos.length > 0 && (
        <section style={{ padding: '100px 0', borderBottom: '2px solid var(--ap-k)' }}>
          <div className="ap-wrap">
            <p className="ap-lab" style={{ margin: '0 0 28px' }}>{s(content, 'trustHeading') || s(content, 'trustEyebrow') || 'Printed for'}</p>
            <p className="ap-d" style={{ margin: 0, fontSize: 'clamp(34px, 4vw, 64px)', lineHeight: 1 }}>
              {logos.map((l, i) => (
                <span key={l.name}>
                  {i > 0 && <span aria-hidden="true" style={{ color: ['var(--ap-c)', 'var(--ap-m)', '#c9b400'][(i - 1) % 3] }}> / </span>}
                  {l.name}
                </span>
              ))}
            </p>
          </div>
        </section>
      )}

      {/* ─── PROCESS ─── */}
      <section style={{ background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: '110px 0 120px', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap ap-g-svc">
          <div>
            <p className="ap-lab" style={{ margin: '0 0 18px', color: 'var(--ap-y)' }}>{s(content, 'processEyebrow') || 'How a job runs'}</p>
            <h2 className="ap-d" style={{ margin: '0 0 20px', fontSize: 'clamp(48px, 5.4vw, 92px)' }}>{s(content, 'processHeading') || 'From file to delivery'}</h2>
            {s(content, 'processSubtitle') && <p style={{ margin: 0, maxWidth: 380, color: 'var(--ap-muted)' }}>{s(content, 'processSubtitle')}</p>}
          </div>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderBottom: '2px solid var(--ap-paper)' }}>
            {steps.map((st, i) => (
              <li key={st.title} style={{ display: 'grid', gridTemplateColumns: '72px minmax(0, 1fr)', gap: 16, borderTop: '2px solid var(--ap-paper)', padding: '22px 0' }}>
                <span className="ap-d" style={{ fontSize: 44, color: ['var(--ap-c)', '#FF5CAD', 'var(--ap-y)'][i % 3] }}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="ap-d" style={{ margin: '0 0 6px', fontSize: 36 }}>{st.title}</h3>
                  <p style={{ margin: 0, color: 'var(--ap-muted)' }}>{st.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      {faqs.length > 0 && (
        <section style={{ padding: '110px 0 120px' }}>
          <div className="ap-wrap ap-g-svc">
            <div>
              <p className="ap-lab" style={{ margin: '0 0 18px' }}>{s(content, 'faqEyebrow') || 'FAQ'}</p>
              <h2 className="ap-d" style={{ margin: '0 0 20px', fontSize: 'clamp(48px, 5.4vw, 92px)' }}>{s(content, 'faqHeading') || 'Questions we get'}</h2>
              {s(content, 'faqSubtitle') && <p style={{ margin: 0, maxWidth: 380, fontWeight: 500 }}>{s(content, 'faqSubtitle')}</p>}
            </div>
            <div className="ap-faq" style={{ border: '2px solid var(--ap-k)', borderBottom: 0 }}>
              {faqs.map((f, i) => (
                <details key={f.question} open={i === 0}>
                  <summary>
                    <span className="ap-d" style={{ fontSize: 'clamp(26px, 2.4vw, 34px)', lineHeight: 1 }}>{f.question}</span>
                    <span className="ap-d ap-plus" aria-hidden="true" style={{ fontSize: 36 }}>+</span>
                  </summary>
                  <p style={{ margin: 0, padding: '18px 24px 24px', fontWeight: 500, maxWidth: '68ch' }}>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── RELATED ─── */}
      {content.relatedSlugs && content.relatedSlugs.length > 0 && (
        <section style={{ padding: '0 0 120px' }}>
          <div className="ap-wrap">
            <p className="ap-lab" style={{ margin: '0 0 20px' }}>Related</p>
            <div className="ap-grid ap-cols-3">
              {content.relatedSlugs.map((slug) => (
                <Link key={slug} href={`/${slug}`} className="ap-cell" style={{ padding: 24, textDecoration: 'none' }}>
                  <span className="ap-d" style={{ fontSize: 34 }}>{slugLabel(slug)}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── CTA ─── */}
      <section style={{ background: 'var(--ap-y)', borderTop: '2px solid var(--ap-k)', padding: '100px 0' }}>
        <div className="ap-wrap" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 40 }}>
          <div style={{ maxWidth: 900 }}>
            {s(content, 'ctaEyebrow') && <p className="ap-lab" style={{ margin: '0 0 18px' }}>{s(content, 'ctaEyebrow')}</p>}
            <h2 className="ap-d" style={{ margin: '0 0 18px', fontSize: 'clamp(52px, 6.4vw, 112px)' }}>{s(content, 'ctaHeading') || 'Ready when you are.'}</h2>
            {s(content, 'ctaSubtitle') && <p style={{ margin: 0, maxWidth: 560, fontWeight: 500 }}>{s(content, 'ctaSubtitle')}</p>}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link href="#quote" className="ap-btn ap-btn-k">Get a quote</Link>
            <a href="tel:+13239398911" className="ap-btn ap-btn-o">(323) 939-8911</a>
          </div>
        </div>
      </section>

      <QuoteSection />
    </main>
  )
}
