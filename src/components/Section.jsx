import { useReveal } from '../hooks/useReveal.js'

// Gives every section the same spacing and the same heading + intro pattern.
export default function Section({ id, title, intro, alt = false, children }) {
  const ref = useReveal()

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 sm:py-24 ${alt ? 'bg-surface' : ''}`}>
      <div ref={ref} className="reveal container-x">
        <header className="mb-10 max-w-2xl">
          <h2 id={`${id}-title`} className="font-display text-4xl font-bold uppercase sm:text-5xl">
            {title}
          </h2>
          <span aria-hidden="true" className="mt-3 block h-1 w-16 bg-accent" />
          <p className="mt-4 text-muted">{intro}</p>
        </header>
        {children}
      </div>
    </section>
  )
}