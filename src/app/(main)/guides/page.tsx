import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumb, QuoteSection } from '@/components/site/blocks'
import { guides } from '@/lib/guides'

export const metadata: Metadata = {
  title: 'Printing Guides for Los Angeles Businesses',
  description:
    'Practical guides to ordering commercial printing in Los Angeles: forms, business cards, banners, brochures, paper stocks and turnaround, from Artistic Printing Co.',
  alternates: { canonical: '/guides' },
}

export default function GuidesPage() {
  return (
    <main className="ap">
      <section style={{ background: 'var(--ap-canary)', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap" style={{ paddingTop: 48, paddingBottom: 72, display: 'flex', flexDirection: 'column', gap: 40 }}>
          <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Guides' }]} />
          <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(60px, 9vw, 152px)' }}>Learn before you print</h1>
          <p style={{ margin: 0, maxWidth: 600, fontSize: 19, fontWeight: 500 }}>
            Straight answers on forms, cards, banners, paper and turnaround from a Los Angeles print shop on Pico Boulevard.
          </p>
        </div>
      </section>
      <section style={{ padding: '80px 0 120px' }}>
        <div className="ap-wrap">
          <div className="ap-grid ap-cols-3">
            {guides.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className="ap-cell" style={{ padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 32, minHeight: 280, textDecoration: 'none' }}>
                <span className="ap-d" style={{ fontSize: 'clamp(30px, 2.6vw, 38px)', lineHeight: 0.95 }}>{g.title}</span>
                <span style={{ fontWeight: 500, fontSize: 15 }}>{g.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <QuoteSection />
    </main>
  )
}
