import Link from 'next/link'
import Image from 'next/image'
import { QuoteForm } from '@/components/quote-form'
import {
  CLIENTS, CONTACT, FEATURED_GUIDES, NEIGHBORHOODS, WORK,
} from '@/lib/site-content'

// Shared sections of the Process Color design, reused across pages.

const SLASH_COLORS = ['var(--ap-c)', 'var(--ap-m)', '#c9b400']

export function SectionHead({
  title, kicker, aside, as = 'h2', size = 'clamp(56px, 6.4vw, 108px)',
}: {
  title: React.ReactNode
  kicker?: string
  aside?: React.ReactNode
  as?: 'h1' | 'h2'
  size?: string
}) {
  const H = as
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 24, marginBottom: 40 }}>
      <div style={{ minWidth: 0 }}>
        {kicker && <p className="ap-lab" style={{ margin: '0 0 18px' }}>{kicker}</p>}
        <H className="ap-d" style={{ margin: 0, fontSize: size }}>{title}</H>
      </div>
      {aside}
    </div>
  )
}

export function ProofLine({ items }: { items: string[] }) {
  return (
    <div style={{ background: 'var(--ap-k)', color: 'var(--ap-paper)' }}>
      <div className="ap-wrap ap-lab" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 40px', paddingTop: 18, paddingBottom: 18 }}>
        {items.map((t, i) => (
          <span key={t} style={{ display: 'contents' }}>
            {i > 0 && <span aria-hidden="true" style={{ color: [ 'var(--ap-c)', 'var(--ap-m)', 'var(--ap-y)' ][(i - 1) % 3] }}>/</span>}
            <span>{t}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function WorkGrid({ title = 'The work', intro }: { title?: string; intro?: string }) {
  return (
    <section id="work" style={{ padding: '120px 0 130px' }}>
      <div className="ap-wrap">
        <SectionHead
          title={title}
          size="clamp(64px, 8vw, 132px)"
          aside={intro ? <p style={{ margin: 0, maxWidth: 420, fontWeight: 500 }}>{intro}</p> : undefined}
        />
        <div className="ap-grid ap-cols-3">
          {WORK.map((w) => (
            <Link key={w.title} href={w.href} className="ap-tile">
              <div style={{ position: 'relative', aspectRatio: '4 / 5', overflow: 'hidden' }}>
                <Image src={w.image} alt={w.alt} fill sizes="(max-width: 560px) 100vw, (max-width: 980px) 50vw, 33vw" className="ap-photo" />
              </div>
              <div className="ap-bar">
                <span className="ap-lab">{w.title}</span>
                <span className="ap-lab" style={{ fontWeight: 500, textAlign: 'right' }}>{w.spec}</span>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 32, display: 'flex', justifyContent: 'flex-end' }}>
          <Link href="/portfolio" className="ap-btn ap-btn-o">All work</Link>
        </div>
      </div>
    </section>
  )
}

export function ClientsList() {
  return (
    <section style={{ padding: '100px 0', borderBottom: '2px solid var(--ap-k)' }}>
      <div className="ap-wrap">
        <p className="ap-lab" style={{ margin: '0 0 28px' }}>Printed for</p>
        <p className="ap-d" style={{ margin: 0, fontSize: 'clamp(36px, 4.4vw, 72px)', lineHeight: 1 }}>
          {CLIENTS.map((c, i) => (
            <span key={c}>
              {i > 0 && <span aria-hidden="true" style={{ color: SLASH_COLORS[(i - 1) % 3] }}> / </span>}
              {c}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}

export function DeliveryArea() {
  return (
    <section style={{ padding: '110px 0 0' }}>
      <div className="ap-wrap">
        <SectionHead
          title="Free delivery across LA"
          aside={<p style={{ margin: 0, maxWidth: 380, fontWeight: 500 }}>From our door on Pico to yours, or pick it up at the shop.</p>}
        />
        <ul className="ap-grid ap-cols-5 ap-d" style={{ listStyle: 'none', margin: 0, padding: 0, fontSize: 'clamp(28px, 2.6vw, 42px)', lineHeight: 1 }}>
          {NEIGHBORHOODS.map((n) => (
            <li key={n} style={{ padding: '22px 18px 18px' }}>{n}</li>
          ))}
          <li style={{ padding: '22px 18px 18px', background: 'var(--ap-k)', color: 'var(--ap-paper)' }}>+ All of LA</li>
        </ul>
      </div>
    </section>
  )
}

export function GuidesStrip() {
  return (
    <section id="learn" style={{ padding: '110px 0 120px' }}>
      <div className="ap-wrap">
        <SectionHead title="Learn before you print" size="clamp(52px, 6vw, 104px)" aside={<Link href="/guides" className="ap-btn ap-btn-o">All guides</Link>} />
        <div className="ap-grid ap-cols-3">
          {FEATURED_GUIDES.map((g) => (
            <Link key={g.href} href={g.href} className="ap-cell" style={{ padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 48, minHeight: 300, textDecoration: 'none' }}>
              <span className="ap-lab" style={{ color: g.tagColor }}>{g.tag}</span>
              <span className="ap-d" style={{ fontSize: 'clamp(34px, 3vw, 44px)', lineHeight: 0.95 }}>{g.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function QuoteSection({
  title = 'Get a quote in one business day.',
  intro = '100 business cards or 100,000 forms. Tell us what you need, or just call.',
  defaultService,
}: {
  title?: string
  intro?: string
  defaultService?: string
}) {
  return (
    <section id="quote" style={{ borderTop: '2px solid var(--ap-k)', padding: '110px 0 120px', scrollMarginTop: 100 }}>
      <div className="ap-wrap ap-g-quote">
        <div>
          <h2 className="ap-d" style={{ margin: '0 0 28px', fontSize: 'clamp(56px, 7vw, 120px)' }}>{title}</h2>
          <p style={{ margin: '0 0 36px', maxWidth: 420, fontWeight: 500 }}>{intro}</p>
          <a href={CONTACT.phoneHref} className="ap-d" style={{ fontSize: 'clamp(44px, 4vw, 56px)', textDecoration: 'none' }}>{CONTACT.phone}</a>
          <p style={{ margin: '14px 0 0' }}><a className="ap-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          <p style={{ margin: '14px 0 0', fontWeight: 500 }}>{CONTACT.street}, {CONTACT.cityLine}<br />{CONTACT.hours}</p>
        </div>
        <QuoteForm defaultService={defaultService} />
      </div>
    </section>
  )
}

export function Breadcrumb({ crumbs }: { crumbs: { label: string; href?: string }[] }) {
  const SITE_URL = 'https://www.artisticprinting.com'
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE_URL}${c.href === '/' ? '' : c.href}` } : {}),
    })),
  }
  return (
    <nav aria-label="Breadcrumb" className="ap-lab" style={{ fontWeight: 600 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {crumbs.map((c, i) => (
        <span key={c.label}>
          {i > 0 && <span aria-hidden="true" style={{ margin: '0 8px' }}>/</span>}
          {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
        </span>
      ))}
    </nav>
  )
}
