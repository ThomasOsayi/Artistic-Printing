'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { collection, onSnapshot, orderBy, query, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { PortfolioItem } from '@/lib/admin-data'
import { Breadcrumb, ClientsList, QuoteSection } from '@/components/site/blocks'
import { WORK } from '@/lib/site-content'

// Metadata lives in ./layout.tsx.
// Projects come from Firestore `portfolio` (managed in /admin/portfolio).
// Until real jobs are uploaded, the stock stand-ins from site-content show.

export default function PortfolioPage() {
  const [projects, setProjects] = useState<PortfolioItem[]>([])
  const [loaded, setLoaded] = useState(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const q = query(collection(db, 'portfolio'), where('visible', '==', true), orderBy('order', 'asc'))
    const unsub = onSnapshot(
      q,
      (snap) => {
        setProjects(
          snap.docs.map((d) => {
            const x = d.data()
            return {
              id: d.id,
              client: x.client || '',
              industry: x.industry || '',
              type: x.type || '',
              description: x.description || '',
              imageUrl: x.imageUrl || '',
              imagePath: x.imagePath || '',
              featured: x.featured ?? false,
              visible: x.visible ?? true,
              order: x.order ?? 999,
            } as PortfolioItem
          }),
        )
        setLoaded(true)
      },
      () => setLoaded(true),
    )
    // If Firestore is unreachable, fall back to the stand-in grid instead of spinning forever.
    const t = setTimeout(() => setLoaded(true), 6000)
    return () => {
      clearTimeout(t)
      unsub()
    }
  }, [])

  const tabs = useMemo(() => {
    const counts: Record<string, number> = {}
    projects.forEach((p) => { if (p.industry) counts[p.industry] = (counts[p.industry] || 0) + 1 })
    return [{ id: 'all', count: projects.length }, ...Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([id, count]) => ({ id, count }))]
  }, [projects])

  const shown = filter === 'all' ? projects : projects.filter((p) => p.industry === filter)
  const useStandIns = loaded && projects.length === 0

  return (
    <main className="ap">
      <section style={{ background: 'var(--ap-c)', borderBottom: '2px solid var(--ap-k)' }}>
        <div className="ap-wrap" style={{ paddingTop: 48, paddingBottom: 72, display: 'flex', flexDirection: 'column', gap: 40 }}>
          <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]} />
          <h1 className="ap-d" style={{ margin: 0, fontSize: 'clamp(64px, 10vw, 168px)' }}>The work</h1>
          <p style={{ margin: 0, maxWidth: 560, fontSize: 19, fontWeight: 500 }}>
            Forms, cards, menus, banners and signs printed on Pico for Los Angeles businesses.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 0 120px' }}>
        <div className="ap-wrap">
          {!useStandIns && tabs.length > 1 && (
            <div role="tablist" aria-label="Filter by industry" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 32 }}>
              {tabs.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={filter === t.id}
                  onClick={() => setFilter(t.id)}
                  className={`ap-btn ${filter === t.id ? 'ap-btn-k' : 'ap-btn-o'}`}
                  style={{ minHeight: 44, padding: '0 18px' }}
                >
                  {t.id === 'all' ? 'All' : t.id} ({t.count})
                </button>
              ))}
            </div>
          )}

          {!loaded && <p className="ap-lab">Loading the work...</p>}

          {loaded && !useStandIns && (
            <div className="ap-grid ap-cols-3">
              {shown.map((p) => (
                <article key={p.id} className="ap-tile">
                  <div style={{ position: 'relative', aspectRatio: '4 / 5', overflow: 'hidden', background: '#eee' }}>
                    {p.imageUrl && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={p.imageUrl} alt={`${p.type} for ${p.client}`} className="ap-photo" style={{ position: 'absolute', inset: 0, objectFit: 'contain', background: '#fff' }} loading="lazy" />
                    )}
                    {p.featured && <span className="ap-lab ap-tag" style={{ position: 'absolute', top: 14, left: 14, background: 'var(--ap-y)', border: '2px solid var(--ap-k)' }}>Featured</span>}
                  </div>
                  <div className="ap-bar" style={{ flexDirection: 'column', gap: 4 }}>
                    <span className="ap-lab">{p.client}</span>
                    <span className="ap-lab" style={{ fontWeight: 500 }}>{[p.type, p.industry].filter(Boolean).join(' / ')}</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {useStandIns && (
            <>
              <p className="ap-lab" style={{ margin: '0 0 24px' }}>A few of the things we print</p>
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
            </>
          )}
        </div>
      </section>

      <ClientsList />
      <QuoteSection />
    </main>
  )
}
