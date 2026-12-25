import { site } from '../data/site.js'

export default function AdiBadge() {
  return (
    <div className="inline-flex items-center gap-4 border border-line bg-surface p-4">
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center border-2 border-white bg-accent font-display text-3xl font-bold text-ink">
        L
      </span>
      <div>
        <p className="font-bold">ADI Approved · No. {site.adi}</p>
        <p className="text-sm text-muted">Dual-control car · Est. {site.established}</p>
      </div>
    </div>
  )
}