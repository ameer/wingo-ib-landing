// Per-IB values. Defaults live here; at startup `loadConfig()` overwrites them with
// public/ib.json, so each IB's deploy changes that one file and needs no rebuild.
// TODO_CONFIRM = sample value / draft copy that needs sign-off before publishing.

/** `both` shows the bonus and the PRO-account offers side by side. */
export type OfferMode = 'both' | 'bonus' | 'account'
export const OFFER_MODES: OfferMode[] = ['both', 'bonus', 'account']
export type AccountKey = 'starter' | 'ecn' | 'pro' | 'goldflex'

// Icons + glow backgrounds are Wingo's own, from wingomarkets.com/en/accounts.
// TODO_CONFIRM: taglines are draft one-liners, check against Wingo's account descriptions.
export const ACCOUNTS: Record<AccountKey, { name: string; className: string; icon: string; glow: string; tagline: string }> = {
  starter: { name: 'Starter', className: 'acc-starter', icon: 'brand/accounts/starter1.svg', glow: 'brand/img/std-main-bg.png', tagline: 'برای شروع' },
  ecn: { name: 'ECN', className: 'acc-ecn', icon: 'brand/accounts/ecn1.svg', glow: 'brand/img/ecn-main-bg.png', tagline: 'اسپرد خام' },
  pro: { name: 'Pro', className: 'acc-pro', icon: 'brand/accounts/pro1.svg', glow: 'brand/img/pro-main-bg.png', tagline: 'برای حرفه‌ای‌ها' },
  goldflex: { name: 'GoldFlex', className: 'acc-goldflex', icon: 'brand/accounts/goldflex-2.svg', glow: 'brand/img/gold-main-bg-1.png', tagline: 'مخصوص طلا' },
}
export const ACCOUNT_KEYS = Object.keys(ACCOUNTS) as AccountKey[]

/** Resolve a public/ asset path against Vite's base URL. Absolute paths and URLs pass through. */
export const asset = (p: string) => (/^(https?:)?\/|^data:/.test(p) ? p : `${import.meta.env.BASE_URL}${p}`)

/* ── Overridable from public/ib.json (see README → "Setting up an IB") ── */

export const ib = {
  name: 'ترانه اکبری', // sample name from the wireframe
  nameLatin: 'Taraneh Akbari', // used in the English footer text
  initials: 'ت‌ا',
  logo: null as string | null, // IB logo; null shows the initials mark
  photo: null as string | null, // IB portrait (`npm run photo`); null shows the placeholder
  bio: 'مهندس ترانه اکبری، فعال و متخصص در حوزه بازارهای مالی، با ارائه لایو ترید روزانه و تحلیل‌های تخصصی در کانال‌های VIP، همراه شماست تا با دسترسی به تحلیل‌های حرفه‌ای، بررسی فرصت‌های معاملاتی و مشاهده معاملات زنده، تجربه‌ای آگاهانه‌تر و هدفمندتر از فعالیت در بازارهای مالی داشته باشید.',
  panelUrl: 'https://clientx.wingomarkets.com/links/go/1771', // this IB's approved ClientX link
  telegram: null as string | null, // username without @; null hides the Telegram links
  instagram: null as string | null, // username without @; null hides the Instagram links
  website: null as string | null, // https:// URL of the IB's own site; null hides it
}

/** One card in `both` mode. `**…**` in `body` renders bold. */
export type OfferCard = { tag: string; title: string; body: string; cta: string }
export type Faq = { q: string; a: string }
export type Step = { title: string; body: string }
export type Fact = { label: string; value: string }
/** Title + body pair, used for the six "why Wingo" tiles (in page order). */
export type Blurb = { title: string; body: string }

export const offer = {
  mode: 'both' as OfferMode, // offer type shown at /
  account: 'pro' as AccountKey, // account shown at /
  minDeposit: '۱۰۰ دلار',
  start: '۲۸ آبان ۱۴۰۵',
  deadline: '۳۰ آذر ۱۴۰۵',
  // Optional per-IB copy. null/empty = the defaults in src/content.ts.
  cards: null as OfferCard[] | null, // `both` mode cards, in priority order
  termsTitle: null as string | null,
  terms: null as string[] | null, // paragraphs of the terms section; `**…**` = bold
  faqs: [] as Faq[], // IB-specific questions, shown after the first FAQ
}

/** Optional per-IB copy for the sections after the offer. null = defaults in src/content.ts / the section. */
export const copy = {
  stepsTitle: null as string | null,
  steps: null as Step[] | null, // exactly the steps shown, in order (3 expected)
  /** Extra bonus section between the steps and "why Wingo"; null hides it. */
  highlight: null as { title: string; body: string; facts: Fact[]; cta: string } | null,
  whyTitle: null as string | null,
  why: null as (Blurb | null)[] | null, // tiles in page order; a missing/null entry keeps that tile's default
  faqs: null as Faq[] | null, // replaces the whole FAQ list (offer.faqs is then ignored)
}

/** Page colour. `brand` drives buttons, highlights and the globe; `brandInk` is text placed on it. */
export const colors = {
  brand: '#1e3a8a',
  brandInk: '#ffffff',
}

/* ── Fixed for every IB ── */

export const wingoLinks = {
  support: 'https://clientx.wingomarkets.com/links/go/1771', //'https://wingomarkets.com/fa/contact-us',
  terms: 'https://wingomarkets.com/dls/documents/Wingo-Markets-Terms-and-Conditions.pdf',
  privacy: 'https://wingomarkets.com/dls/documents/Wingo-Markets-Privacy-Policy.pdf',
  withdrawals: 'https://wingomarkets.com/fa', // TODO_CONFIRM: page listing withdrawal methods & timing
}

// Verbatim from the Wingo Persian site footer. Do not edit.
export const RISK_WARNING =
  'معامله ابزارهای مشتقه و محصولات اهرمی با سطح بالایی از ریسک همراه است و ممکن است برای همه سرمایه‌گذاران مناسب نباشد. پیش از شروع معامله، اطمینان حاصل کنید که ریسک‌های مربوطه را به‌طور کامل درک کرده‌اید و تنها با پولی معامله کنید که توانایی از دست دادن آن را دارید. وینگو مارکتس توسط Wingo Group LTD اداره می‌شود؛ شرکتی ثبت‌شده در جزیره خودمختار موالی (موهلی)، اتحادیه کومور، با شماره ثبت HY00523010 و دارای مجوز از سازمان خدمات بین‌المللی موالی (MISA) تحت مجوز کارگزاری و تسویه بین‌المللی شماره T2023302.'
export const REGISTERED_OFFICE =
  'Registered Office: New City, Acton Building, No. 64, 106, Podgorica, Montenegro.'
export const englishDisclaimer = (ibName: string) =>
  `This page has been published to introduce Wingo Markets' offer to the audience of ${ibName}. ${ibName} is an independent introducing partner and is not a representative or employee of Wingo Markets. The bonus, terms and services are provided by Wingo Markets, and only Wingo's official terms apply.`
