import { ArrowLeft, BadgePercent, Coins, Trophy, Wallet, type LucideIcon } from 'lucide-react'
import { copy, ib } from '../../config/ib'
import { Rich, Split, brandBtn, wrap } from '../shared'

const ICONS: LucideIcon[] = [BadgePercent, Wallet, Trophy, Coins]

/** Optional bonus recap between the steps and "why Wingo" (ib.json `highlight`). */
export function Highlight() {
  const h = copy.highlight
  if (!h) return null
  return (
    <section className={`${wrap} py-8 @3xl:py-12`}>
      <div data-offer-card className="spin-border rounded-[28px]">
        <div className="relative overflow-hidden rounded-[28px] bg-paper p-5 shadow-[0_30px_80px_-50px_#0005] ring-1 ring-line-soft @md:p-8 @3xl:p-10">
          <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[420px] rounded-full bg-brand/15 blur-3xl" />
          <h2 data-split className="relative text-[clamp(1.6rem,4.6cqw,2.6rem)] leading-[1.35] font-black"><Split text={h.title} /></h2>
          {h.body && <p data-fade className="relative mt-4 max-w-[68ch] text-lg leading-8 text-ink-soft"><Rich text={h.body} /></p>}

          <ul className={`relative mt-7 grid gap-3 ${h.facts.length >= 3 ? '@md:grid-cols-3' : '@md:grid-cols-2'}`}>
            {h.facts.map((f, i) => {
              const Icon = ICONS[i % ICONS.length]
              return (
                <li key={f.label} data-fact className="flex items-center gap-4 rounded-2xl bg-page p-4 ring-1 ring-line-soft @3xl:p-5">
                  <span data-icon className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-deep">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm text-ink-mute">{f.label}</div>
                    <div className="mt-0.5 text-xl font-extrabold @3xl:text-2xl">{f.value}</div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div data-offer-cta className="relative mt-6 inline-block">
            <a href={ib.panelUrl} target="_blank" rel="noopener" data-magnetic className={brandBtn}>
              {h.cta}
              <span className="nudge grid size-9 place-items-center rounded-full bg-brand-ink/10"><ArrowLeft className="size-4" /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
