import { useId, useState } from 'react'

export default function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div className="border border-line bg-surface">
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-4 p-6 text-left font-display text-xl font-bold uppercase"
        >
          {question}
          <span aria-hidden="true" className={`text-3xl text-accent transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
            +
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-muted">{answer}</p>
        </div>
      </div>
    </div>
  )
}