import Link from 'next/link'
import Image from 'next/image'
import { CONTACT } from '@/lib/site-content'

const FOOT_LINKS = {
  print: [
    { href: '/carbonless-forms-printing-los-angeles', label: 'Carbonless forms' },
    { href: '/business-card-printing-los-angeles', label: 'Business cards' },
    { href: '/brochure-printing-los-angeles', label: 'Brochures' },
    { href: '/banner-printing-los-angeles', label: 'Banners' },
    { href: '/large-format-printing-los-angeles', label: 'Large format' },
  ],
  company: [
    { href: '/about', label: 'About' },
    { href: '/portfolio', label: 'Our work' },
    { href: '/guides', label: 'Printing guides' },
    { href: '/contact', label: 'Contact' },
    { href: '/staff-login', label: 'Staff login' },
  ],
}

export function Footer() {
  return (
    <footer className="ap" style={{ background: 'var(--ap-k)', color: 'var(--ap-paper)', borderTop: '2px solid var(--ap-k)' }}>
      <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', height: 28 }}>
        <span style={{ background: 'var(--ap-c)' }} />
        <span style={{ background: 'var(--ap-m)' }} />
        <span style={{ background: 'var(--ap-y)' }} />
        <span style={{ background: 'var(--ap-paper)' }} />
      </div>
      <div className="ap-wrap" style={{ paddingTop: 80, paddingBottom: 32 }}>
        <div className="ap-g-foot" style={{ paddingBottom: 72 }}>
          <Image src="/logo-badge.png" alt="Artistic Printing Company" width={160} height={145} style={{ width: 160, height: 'auto' }} />
          <div>
            <p className="ap-lab" style={{ margin: '0 0 14px', color: 'var(--ap-y)' }}>Visit</p>
            <p style={{ margin: 0, lineHeight: 1.7 }}>
              <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                {CONTACT.street}<br />{CONTACT.cityLine}
              </a>
              <br />{CONTACT.hours}
            </p>
            <p style={{ margin: '18px 0 0', lineHeight: 1.7 }}>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a><br />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
          </div>
          <div>
            <p className="ap-lab" style={{ margin: '0 0 14px', color: 'var(--ap-c)' }}>Print</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, lineHeight: 1.9 }}>
              {FOOT_LINKS.print.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="ap-lab" style={{ margin: '0 0 14px', color: '#FF5CAD' }}>Company</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, lineHeight: 1.9 }}>
              {FOOT_LINKS.company.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="ap-d" aria-hidden="true" style={{ margin: 0, fontSize: 'clamp(30px, 12.6vw, 200px)', lineHeight: 0.82, whiteSpace: 'nowrap', overflow: 'hidden' }}>
          Artistic Printing
        </p>
        <p className="ap-lab" style={{ margin: '28px 0 0', fontWeight: 500, color: '#a9a9a4' }}>
          © {new Date().getFullYear()} Artistic Printing Company. Family owned since {CONTACT.founded}.
        </p>
      </div>
    </footer>
  )
}
