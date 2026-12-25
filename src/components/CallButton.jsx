import { site } from '../data/site.js'

export default function CallButton({ children = 'Call Now', className = '' }) {
  return (
    <a
      href={site.phoneHref}
      className={`inline-flex items-center justify-center gap-2 bg-accent px-6 py-3 font-bold uppercase tracking-wide text-ink transition-transform hover:-translate-y-0.5 ${className}`}
    >
      <span aria-hidden="true">📞</span>
      {children}
    </a>
  )
}