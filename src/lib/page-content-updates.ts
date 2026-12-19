import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { PageContent } from './admin-data'
import { SEED_PAGES } from './page-content-seed'
import { SERVICE_SEED_PAGES } from './service-content-seed'


/**
 * Explicit, one-off content updates for docs that ALREADY EXIST in Firestore.
 *
 * Why this exists separately from page-content-seed.ts:
 * `seedPageContent()` is idempotent — it deliberately SKIPS any doc that
 * already exists, so admin edits are never clobbered on admin mount.
 * That means it cannot be used to push changes to live docs.
 *
 * This module is the opposite: a deliberate, manually-triggered overwrite
 * of specific fields on specific docs. Run from /admin/content-update.
 *
 * To use for a future batch: replace the CONTENT_UPDATES array, run it once,
 * then either empty the array or leave it (re-running is harmless — it just
 * rewrites the same values).
 */

// Any subset of PageContent fields, keyed by doc ID.
type FieldUpdates = Partial<Omit<PageContent, 'id'>>

// Pull corrected fields straight from the seed files so the live docs and the
// seeds cannot drift apart.
function fromSeed(id: string, keys: (keyof PageContent)[]): FieldUpdates {
  const page = [...SEED_PAGES, ...SERVICE_SEED_PAGES].find((p) => p.id === id)
  if (!page) throw new Error(`No seed page with id ${id}`)
  const out: Record<string, unknown> = {}
  for (const k of keys) out[k] = page[k as keyof typeof page]
  return out as FieldUpdates
}

export interface ContentUpdate {
  id: string
  label: string // human-readable, for the UI log
  fields: FieldUpdates
}

// ─── Batch: founding-year correction (July 2026) ──────────────────────
export const CONTENT_UPDATES: ContentUpdate[] = [
  {
    id: 'industry-healthcare-printing-los-angeles',
    label: 'Healthcare',
    fields: {
      sections: {
        complianceSubtitle:
          "We've spent 30+ years adapting our shop to the specific needs of LA-area medical providers.",
      },
    },
  },
  // ─── Batch: SEO meta for weak-CTR service pages (2026-11-21) ─────────
  // Banner page ranks ~10.8 for school/sports and restaurant vinyl banner queries;
  // business card page ranks ~15 for finish queries (soft-touch, matte vs gloss).
  {
    id: 'service-banner-printing-los-angeles',
    label: 'Banner printing (SEO meta 2026-11-21)',
    fields: {
      metaTitle: 'Vinyl & Mesh Banner Printing in Los Angeles',
      metaDescription:
        'Custom 13 oz vinyl, mesh and retractable banners printed in Los Angeles for schools, sports fields, restaurants and events. Grommets included, free LA delivery.',
    },
  },
  {
    id: 'service-business-card-printing-los-angeles',
    label: 'Business card printing (SEO meta 2026-11-21)',
    fields: {
      metaTitle: 'Business Card Printing in LA: Matte, Gloss, Soft-Touch',
      metaDescription:
        'Business cards printed in Los Angeles on 16pt to 32pt stock with matte, gloss, soft-touch, spot UV or foil finishes. Proofs you approve and free LA delivery.',
    },
  },
  // ─── Batch: SEO meta for weak-CTR industry pages (2026-11-28) ────────
  // Education page: 230 imp, 0 clicks, pos ~54 ("printing for education", "printing for schools",
  // "education print fulfillment"). Healthcare page: 208 imp, 0 clicks, pos ~67
  // ("healthcare printing services", "medical printing services"). Titles now match query wording.
  // Healthcare description drops the unconfirmed "24-48hr turnaround".
  {
    id: 'industry-education-printing-los-angeles',
    label: 'Education (SEO meta 2026-11-28)',
    fields: {
      metaTitle: 'Printing for Schools & Education in Los Angeles',
      metaDescription:
        'Printing for LA schools, colleges and districts: course catalogs, handbooks, bilingual enrollment forms, programs, banners and signage. Free LA County delivery.',
    },
  },
  {
    id: 'industry-healthcare-printing-los-angeles',
    label: 'Healthcare (SEO meta 2026-11-28)',
    fields: {
      metaTitle: 'Healthcare & Medical Printing Services in Los Angeles',
      metaDescription:
        'Medical and healthcare printing in LA: patient intake and NCR forms, consents, prescription pads, signage and bilingual materials. HIPAA-aware, BAA available.',
    },
  },
  // ─── Batch: SEO meta for weak-CTR industry pages (2026-12-05) ────────
  // Hospitality: 175 imp, 1 click, pos ~49 ("hospitality printing solutions" 46 imp pos 57,
  // "restaurant printing services" 29 pos 58, "hospitality printing services" 11 pos 63).
  // Automotive: 54 imp, 0 clicks, pos ~41 ("automotive printing services" pos 60,
  // "printing for auto dealerships" pos 16). Titles only: metaDescription on these two docs is
  // pinned at render time by the client-requested removals batch below (CLIENT_CORRECTIONS).
  {
    id: 'industry-hospitality-printing-los-angeles',
    label: 'Hospitality (SEO meta 2026-12-05)',
    fields: {
      metaTitle: 'Hospitality & Restaurant Printing Services in LA',
    },
  },
  {
    id: 'industry-automotive-printing-los-angeles',
    label: 'Automotive (SEO meta 2026-12-05)',
    fields: {
      metaTitle: 'Auto Dealership & Automotive Printing Services in LA',
    },
  },
  // ─── Batch: SEO meta and copy (2026-12-12) ───────────────────────────
  // Brochure: 53 imp, 0 clicks, pos ~23 ("brochure printing los angeles" 14 imp pos 21,
  // "brochure printing in los angeles" 9 pos 21, "pamphlet printing los angeles" 8 pos 23,
  // "custom brochures los angeles" 6 pos 20). Title adds "pamphlet"; description names folds and stocks.
  // Hospitality: Google AI Overviews for "restaurant menu printing" cite pages that list menu formats;
  // printIntro (not pinned by CLIENT_CORRECTIONS) now names dine-in, take-out and specials formats.
  {
    id: 'service-brochure-printing-los-angeles',
    label: 'Brochure (SEO meta 2026-12-12)',
    fields: {
      metaTitle: 'Brochure & Pamphlet Printing in Los Angeles',
      metaDescription:
        'Custom brochure and pamphlet printing in Los Angeles: tri-fold, bi-fold, Z-fold and booklets on 100 lb gloss or 80 lb matte, folded in-house. Free LA delivery.',
    },
  },
  {
    id: 'industry-hospitality-printing-los-angeles',
    label: 'Hospitality (menu formats copy 2026-12-12)',
    fields: {
      sections: {
        printIntro:
          'From dine-in dinner and wine menus and take-out menus to table tents, specials inserts and full hotel collateral rollouts, we handle the full range of restaurant menu printing and hospitality print.',
      },
    },
  },
  // ─── Batch: SEO copy for low-position industry pages (2026-12-19) ─────
  // Titles from 2026-11-28 are live, but both pages still rank ~55-65, so the gap is on-page wording.
  // Education: 297 imp, 0 clicks, pos 55.7 ("printing for schools" 48 imp pos 70, "education print
  // fulfillment" 47 pos 75, "printing for education" 34 pos 54, "school printing services" 28 pos 53).
  // Healthcare: 367 imp, 1 click, pos 64.2 ("medical printing services" 72 imp pos 75, "healthcare
  // printing services" 68 pos 67, "healthcare print services" 35 pos 80). printIntro now uses the
  // query wording and names items already listed on each page.
  {
    id: 'industry-education-printing-los-angeles',
    label: 'Education (SEO copy 2026-12-19)',
    fields: {
      sections: {
        printIntro:
          'School printing services for K-12 schools, community colleges, universities and districts across LA: course catalogs, handbooks, bilingual enrollment forms, graduation programs, diplomas and certificates, banners and campus signage, printed and delivered free in LA County.',
      },
    },
  },
  {
    id: 'industry-healthcare-printing-los-angeles',
    label: 'Healthcare (SEO copy 2026-12-19)',
    fields: {
      sections: {
        printIntro:
          'Medical and healthcare printing services for LA hospitals, clinics, dental offices, hospices and home health agencies: patient intake and carbonless forms, consent forms, patient education brochures, bilingual EN/ES materials and ADA wayfinding signage, with a BAA available.',
      },
    },
  },
  // ─── Batch: client-requested removals (Dec 2026) ─────────────────────
  // Also applied at render time (see CLIENT_CORRECTIONS below) so the live
  // site is correct even before this batch is run from /admin.
  // Artistic never produced custom packaging (bags, napkins, coasters, food
  // packaging, gift card holders) or vehicle wraps. Emails from
  // design@artisticprinting.com, Apr 30 and May 5 2026.
  {
    id: 'industry-hospitality-printing-los-angeles',
    label: 'Hospitality (remove packaging, napkins, coasters)',
    fields: {
      ...fromSeed('industry-hospitality-printing-los-angeles', ['metaDescription', 'h1', 'heroSubtitle', 'complianceCards', 'printItems', 'faqs']),
    },
  },
  {
    id: 'industry-automotive-printing-los-angeles',
    label: 'Automotive (remove vehicle wraps)',
    fields: {
      ...fromSeed('industry-automotive-printing-los-angeles', ['metaDescription', 'heroSubtitle', 'printItems', 'faqs']),
      // Hero was a London Underground sign; use a dealership showroom.
      sections: { heroImage: '/images/automotive.jpg' },
    },
  },
  {
    id: 'service-large-format-printing-los-angeles',
    label: 'Large format (remove vehicle wraps, add wallpapers)',
    fields: {
      ...fromSeed('service-large-format-printing-los-angeles', ['metaDescription', 'heroSubtitle', 'complianceCards', 'specRows', 'printItems', 'faqs']),
      // Hero was a circuit-board stock photo; use the wide format printer shot.
      sections: { heroImage: '/images/banner.jpg' },
    },
  },
  {
    id: 'service-business-card-printing-los-angeles',
    label: 'Business cards (hero photo shows actual cards)',
    fields: { sections: { heroImage: '/images/business-cards.jpg' } },
  },
]

/**
 * Corrections the client asked for, merged over the Firestore doc at render
 * time in [slug]/page.tsx. Safe to keep after the admin batch has run: the
 * values are identical.
 */
export const CLIENT_CORRECTIONS: Record<string, FieldUpdates> = Object.fromEntries(
  CONTENT_UPDATES.filter((u) => u.label.includes('remove') || u.label.includes('hero photo')).map((u) => [u.id, u.fields]),
)

export function applyCorrections<T extends { id: string; sections?: Record<string, string> }>(page: T): T {
  const fix = CLIENT_CORRECTIONS[page.id]
  if (!fix) return page
  const { sections, ...rest } = fix
  return { ...page, ...rest, sections: { ...(page.sections ?? {}), ...(sections ?? {}) } }
}

export interface UpdateResult {
  id: string
  label: string
  status: 'updated' | 'missing' | 'error'
  message?: string
}

/**
 * Applies CONTENT_UPDATES to Firestore.
 * Requires an authenticated user (pageContent write rule = request.auth != null).
 * Skips docs that don't exist rather than creating them — this is an update
 * tool, not a seeder, and silently creating a half-formed doc would be worse
 * than failing loudly.
 */
export async function applyContentUpdates(
  updates: ContentUpdate[] = CONTENT_UPDATES,
): Promise<UpdateResult[]> {
  const results: UpdateResult[] = []

  for (const update of updates) {
    try {
      const ref = doc(db, 'pageContent', update.id)
      const snap = await getDoc(ref)

      if (!snap.exists()) {
        results.push({
          id: update.id,
          label: update.label,
          status: 'missing',
          message: 'Doc not found in Firestore',
        })
        continue
      }

      // Firestore replaces a map when its parent key is updated. Convert
      // sparse section changes to dot-path fields so other section copy stays.
      const firestoreFields: Record<string, unknown> = { ...update.fields }
      if (update.fields.sections) {
        delete firestoreFields.sections
        for (const [key, value] of Object.entries(update.fields.sections)) {
          firestoreFields[`sections.${key}`] = value
        }
      }

      await updateDoc(ref, {
        ...firestoreFields,
        updatedAt: serverTimestamp(),
      })

      results.push({
        id: update.id,
        label: update.label,
        status: 'updated',
        message: Object.keys(update.fields).join(', '),
      })
    } catch (err) {
      results.push({
        id: update.id,
        label: update.label,
        status: 'error',
        message: err instanceof Error ? err.message : String(err),
      })
    }
  }

  return results
}