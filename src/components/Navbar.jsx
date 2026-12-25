import { useEffect, useState } from 'react'
import { navItems, site } from '../data/site.js'
import { useActiveSection } from '../hooks/useActiveSection.js'
import CallButton from './CallButton.jsx'
import Logo from './Logo.jsx'

const sectionIds = ['home', ...navItems.map((item) => item.id)]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = navItems.map((item) => (
    <li key={item.id}>
      <a
        href={`#${item.id}`}
        onClick={() => setOpen(false)}
        aria-current={active === item.id ? 'location' : undefined}
        className="block py-3 text-sm font-semibold uppercase tracking-wider text-muted hover:text-text aria-[current]:text-accent lg:py-2"
      >
        {item.label}
      </a>
    </li>
  ))

  const bar = 'block h-0.5 w-6 bg-text transition duration-300'

  return (
    <>
      <div className="bg-accent text-ink">
        <div className="container-x flex items-center justify-between gap-4 py-2 text-sm font-semibold">
          <p>📍 Serving {site.location} · Est. {site.established}</p>
          <a href={site.phoneHref} className="hidden whitespace-nowrap sm:block">📞 {site.phone}</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-base">
        <nav aria-label="Main" className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />
          <ul className="hidden gap-8 lg:flex">{links}</ul>
          <div className="hidden lg:block">
            <CallButton className="text-sm">Book a Lesson</CallButton>
          </div>

          <button
            type="button"
            className="grid size-11 place-content-center gap-1.5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <span className={`${bar} ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`${bar} ${open ? 'opacity-0' : ''}`} />
            <span className={`${bar} ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </nav>

        <div
          id="mobile-menu"
          inert={!open}
          className={`absolute inset-x-0 top-full border-b border-line bg-base transition duration-300 lg:hidden ${
            open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <div className="container-x pb-6 pt-2">
            <ul>{links}</ul>
            <CallButton className="mt-3 w-full">Book a Lesson</CallButton>
          </div>
        </div>
      </header>
    </>
  )
}