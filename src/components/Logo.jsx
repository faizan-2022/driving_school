import { site } from '../data/site.js'

export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3">
      <span aria-hidden="true" className="grid size-10 place-items-center border-2 border-white bg-accent font-display text-2xl font-bold text-ink">
        L
      </span>
      <span className="font-display text-xl font-bold uppercase leading-none">{site.name}</span>
    </a>
  )
}