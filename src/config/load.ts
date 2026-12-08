// Reads public/ib.json at startup and merges it over the defaults in ./ib.ts.
// The file is fetched fresh every time (cache-busting query + no-store), so an edit
// on the server shows on the next page load, past both browser and CDN caches.
import { ACCOUNTS, OFFER_MODES, colors, copy, ib, offer, type AccountKey, type Blurb, type Fact, type Faq, type OfferCard, type OfferMode, type Step } from './ib'

type Json = Record<string, unknown>

const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined)
const strOrNull = (v: unknown) => (v === null ? null : str(v))
const httpUrl = (v: unknown) => { const s = str(v); return s && /^https?:\/\//.test(s) ? s : undefined }
const color = (v: unknown) => { const s = str(v); return s && CSS.supports('color', s) ? s : undefined }
const handle = (v: unknown) => (v === null ? null : str(v)?.replace(/^@/, '').match(/^[\w.]+$/)?.[0])
const strList = (v: unknown) => { const a = Array.isArray(v) ? v.map(str).filter((x) => x !== undefined) : []; return a.length ? a : undefined }
/** An array of objects whose `keys` are all non-empty strings; invalid items are dropped. */
const records = <T,>(v: unknown, keys: (keyof T & string)[]) => {
  if (!Array.isArray(v)) return undefined
  const out = v.filter((x): x is T => !!x && typeof x === 'object' && keys.every((k) => str((x as Json)[k])))
  return out.length ? out : undefined
}
const pick = <T extends object>(target: T, values: Partial<Record<keyof T, unknown>>) => {
  for (const [k, v] of Object.entries(values)) if (v !== undefined) (target as Json)[k] = v
}

export async function loadConfig() {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}ib.json?v=${Date.now()}`, { cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    apply(await res.json())
  } catch (e) {
    console.warn('[ib.json] not loaded, using built-in defaults:', e)
  }
  paint()
}

function apply(c: Json) {
  pick(ib, {
    name: str(c.name),
    nameLatin: str(c.nameLatin),
    initials: str(c.initials),
    logo: strOrNull(c.logo),
    photo: strOrNull(c.photo),
    bio: str(c.bio),
    panelUrl: httpUrl(c.panelUrl),
    telegram: handle(c.telegram),
    instagram: handle(c.instagram),
    website: c.website === null ? null : httpUrl(c.website),
  })

  const o = (c.offer ?? {}) as Json
  const mode = str(o.mode)
  const account = str(o.account)
  pick(offer, {
    mode: OFFER_MODES.includes(mode as OfferMode) ? (mode as OfferMode) : undefined,
    account: account && account in ACCOUNTS ? (account as AccountKey) : undefined,
    minDeposit: str(o.minDeposit),
    start: str(o.start),
    deadline: str(o.deadline),
    cards: records<OfferCard>(o.cards, ['tag', 'title', 'body', 'cta']),
    termsTitle: str(o.termsTitle),
    terms: strList(o.terms),
    faqs: records<Faq>(o.faqs, ['q', 'a']),
  })

  const h = (c.highlight ?? {}) as Json
  const hFacts = records<Fact>(h.facts, ['label', 'value'])
  const why = Array.isArray(c.why) ? c.why.map((x) => records<Blurb>([x], ['title', 'body'])?.[0] ?? null) : undefined
  pick(copy, {
    stepsTitle: str(c.stepsTitle),
    steps: records<Step>(c.steps, ['title', 'body']),
    highlight: str(h.title) && hFacts ? { title: str(h.title)!, body: str(h.body) ?? '', facts: hFacts, cta: str(h.cta) ?? 'شروع کنید' } : undefined,
    whyTitle: str(c.whyTitle),
    why: why?.some(Boolean) ? why : undefined,
    faqs: records<Faq>(c.faqs, ['q', 'a']),
  })

  const k = (c.colors ?? {}) as Json
  pick(colors, { brand: color(k.brand), brandInk: color(k.brandInk) })
}

/** Push the IB's colours and name into the document. */
function paint() {
  const s = document.documentElement.style
  s.setProperty('--ib-brand', colors.brand)
  s.setProperty('--color-brand-ink', colors.brandInk)
  document.title = `${ib.name} · همکار وینگو گروپ`
}
