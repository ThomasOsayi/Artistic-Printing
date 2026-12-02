import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb, QuoteSection } from '@/components/site/blocks'
import { guides, guideBySlug } from '@/lib/guides'

const SITE_URL = 'https://www.artisticprinting.com'
export const dynamicParams = false
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug)
  if (!g) return {}
  return {
    title: g.title,
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: 'article', title: g.title, description: g.description, url: `${SITE_URL}/guides/${g.slug}`, publishedTime: g.date, modifiedTime: g.updated ?? g.date },
  }
}

const fmt = (d: string) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function Body({ text }: { text: string }) {
  const out: React.ReactNode[] = []
  let list: string[] = []
  const flush = () => {
    if (list.length) out.push(<ul key={`l${out.length}`} className="ap-guide-list">{list.map((l, i) => <li key={i}>{l}</li>)}</ul>)
    list = []
  }
  text.split('\n').map((l) => l.trim()).filter(Boolean).forEach((l, i) => {
    if (l.startsWith('- ')) { list.push(l.slice(2)); return }
    flush()
    out.push(l.startsWith('## ')
      ? <h2 key={i} className="ap-d" style={{ margin: '56px 0 16px', fontSize: 'clamp(36px, 3.6vw, 52px)', lineHeight: 0.95 }}>{l.slice(3)}</h2>
      : <p key={i} style={{ margin: '0 0 20px', fontSize: 19, lineHeight: 1.65 }}>{l}</p>)
  })
  flush()
  return <>{out}</>
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug)
  if (!g) notFound()
  const ld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description, abstract: g.shortAnswer, datePublished: g.date, dateModified: g.updated ?? g.date, url: `${SITE_URL}/guides/${g.slug}`, keywords: g.keywords.join(', '), author: { '@type': 'Organization', name: 'Artistic Printing Co.', url: SITE_URL }, publisher: { '@type': 'Organization', name: 'Artistic Printing Co.', url: SITE_URL } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ]
  return (
    <main className="ap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <section style={{ background: 'var(--ap-canary)', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap" style={{ paddingTop: 48, paddingBottom: 64, display: 'flex', flexDirection: 'column', gap: 32 }}>
          <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Guides', href: '/guides' }, { label: 'Guide' }]} />
          <p className="ap-lab" style={{ margin: 0 }}>{fmt(g.date)}{g.updated && g.updated !== g.date ? ` / Updated ${fmt(g.updated)}` : ''} / Artistic Printing Co.</p>
          <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(44px, 5.6vw, 96px)', maxWidth: '20ch' }}>{g.title}</h1>
          <p style={{ margin: 0, maxWidth: 720, fontSize: 19, fontWeight: 500 }}>{g.description}</p>
        </div>
      </section>
      <article className="ap-wrap" style={{ paddingTop: 64, paddingBottom: 110 }}>
        <div style={{ maxWidth: 820 }}>
          <aside aria-label="Short answer" style={{ border: '2px solid var(--ap-k)', background: 'var(--ap-y)', padding: '24px 28px', marginBottom: 40 }}>
            <p className="ap-lab" style={{ margin: '0 0 10px' }}>The short answer</p>
            <p style={{ margin: 0, fontSize: 19, fontWeight: 500, lineHeight: 1.6 }}>{g.shortAnswer}</p>
          </aside>
          <Body text={g.body} />
          <h2 className="ap-d" style={{ margin: '64px 0 20px', fontSize: 'clamp(36px, 3.6vw, 52px)' }}>Questions, answered in one line</h2>
          <dl style={{ margin: 0, borderTop: '2px solid var(--ap-k)' }}>
            {g.faqs.map((f) => (
              <div key={f.q} style={{ padding: '18px 0', borderBottom: '2px solid var(--ap-k)' }}>
                <dt style={{ fontWeight: 700 }}>{f.q}</dt>
                <dd style={{ margin: '6px 0 0' }}>{f.a}</dd>
              </div>
            ))}
          </dl>
          <div style={{ marginTop: 56, background: 'var(--ap-k)', color: 'var(--ap-paper)', padding: 32 }}>
            <h2 className="ap-d" style={{ margin: '0 0 12px', fontSize: 44 }}>Need this printed in Los Angeles?</h2>
            <p style={{ margin: '0 0 22px', color: 'var(--ap-muted)' }}>Artistic Printing Co. is a family-owned commercial printer at 5878 West Pico Boulevard with free pickup and delivery across LA.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {g.related.map((r) => (
                <Link key={r.href} href={r.href === '/contact' ? '#quote' : r.href} className={`ap-btn ${r.href === '/contact' ? 'ap-btn-p' : 'ap-btn-ghost-light'}`} style={{ minHeight: 48, fontSize: 13 }}>{r.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </article>
      <QuoteSection />
    </main>
  )
}
