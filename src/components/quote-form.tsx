"use client"

import { useId, useState, type FormEvent } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { CONTACT, QUOTE_OPTIONS } from '@/lib/site-content'

interface QuoteFormProps {
  /** Pre-selects the "Printing" field, e.g. on a service page. */
  defaultService?: string
}

/**
 * Quote request styled as a three-part carbonless job ticket.
 * Writes to Firestore `quotes` and fires the Resend notification.
 * (Fixes the old bug where `company` was always sent as an empty string.)
 */
export function QuoteForm({ defaultService }: QuoteFormProps) {
  const uid = useId()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const fd = new FormData(form)
    const fullName = String(fd.get('name') || '').trim()
    const [firstName, ...rest] = fullName.split(/\s+/)
    const service = String(fd.get('service') || '')
    const quantity = String(fd.get('quantity') || '')
    const details = String(fd.get('details') || '')

    const quoteData = {
      firstName: firstName || fullName,
      lastName: rest.join(' '),
      email: String(fd.get('email') || ''),
      phone: String(fd.get('phone') || ''),
      company: String(fd.get('company') || ''),
      service,
      quantity,
      message: details,
      status: 'new',
    }

    try {
      await addDoc(collection(db, 'quotes'), {
        ...quoteData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      fetch('/api/send-quote-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quoteData),
      }).catch((err) => console.error('Email notification failed:', err))
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const id = (n: string) => `${uid}-${n}`

  return (
    <div className="ap-ncr">
      <form onSubmit={handleSubmit} style={{ background: 'var(--ap-paper)', border: '2px solid var(--ap-k)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, padding: 14, borderBottom: '2px dashed var(--ap-k)' }}>
          <span className="ap-lab">Quote request / Job ticket</span>
          <span className="ap-lab" style={{ fontWeight: 500 }}>Copy 1 of 3 / White: Artistic</span>
        </div>
        <div className="ap-g-form">
          <div className="ap-box"><label htmlFor={id('name')}>Name</label><input id={id('name')} name="name" type="text" autoComplete="name" required /></div>
          <div className="ap-box"><label htmlFor={id('co')}>Company</label><input id={id('co')} name="company" type="text" autoComplete="organization" /></div>
          <div className="ap-box"><label htmlFor={id('email')}>Email</label><input id={id('email')} name="email" type="email" autoComplete="email" required /></div>
          <div className="ap-box"><label htmlFor={id('phone')}>Phone</label><input id={id('phone')} name="phone" type="tel" autoComplete="tel" required /></div>
          <div className="ap-box">
            <label htmlFor={id('what')}>Printing</label>
            <select id={id('what')} name="service" defaultValue={defaultService || QUOTE_OPTIONS[0]}>
              {QUOTE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="ap-box"><label htmlFor={id('qty')}>Quantity</label><input id={id('qty')} name="quantity" type="text" placeholder="500" /></div>
          <div className="ap-box" style={{ gridColumn: '1 / -1' }}>
            <label htmlFor={id('msg')}>Details</label>
            <textarea id={id('msg')} name="details" rows={4} placeholder="Size, paper, parts, deadline" required />
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '20px 14px 14px' }}>
          <p style={{ margin: 0, fontWeight: 500, maxWidth: 360 }}>
            Have a file? Email it to <a className="ap-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
          <button type="submit" className="ap-btn ap-btn-k" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send for a quote'}
          </button>
        </div>
        <div aria-live="polite">
          {status === 'sent' && (
            <p style={{ margin: 0, padding: '14px', borderTop: '2px solid var(--ap-k)', background: 'var(--ap-y)', fontWeight: 600 }}>
              Got it. We will reply within one business day.
            </p>
          )}
          {status === 'error' && (
            <p style={{ margin: 0, padding: '14px', borderTop: '2px solid var(--ap-k)', background: 'var(--ap-pink)', fontWeight: 600 }}>
              Something went wrong. Please call us at {CONTACT.phone}.
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
