import Section from '../components/Section.jsx'
import { site } from '../data/site.js'

const stats = [
  [site.established, 'Established'],
  ['10+', 'Years teaching'],
  ['1:1', 'Personal tuition'],
]

const steps = [
  ['Listen', 'We start with where you are now and what worries you.'],
  ['Practise', 'One skill at a time, on real Dublin roads, with clear explanations.'],
  ['Progress', 'Honest feedback after each lesson until you are test ready.'],
]

export default function About() {
  return (
    <Section id="about" title="About Us" alt intro="A Dublin driving school built on patience, clear teaching and safe habits that last.">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-lg">
            Rooted in Dublin and teaching since {site.established}, we know the roundabouts, bus lanes and busy junctions our learners face every day.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-2">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse border border-line bg-base p-4 text-center">
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="font-display text-4xl font-bold text-accent">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {/* The teaching approach, drawn as a road with three stops */}
        <ol className="ml-4 space-y-8 border-l-4 border-dashed border-line">
          {steps.map(([title, text], index) => (
            <li key={title} className="relative pl-10">
              <span aria-hidden="true" className="absolute -left-[1.375rem] grid size-10 place-items-center rounded-full bg-accent font-bold text-ink">
                {index + 1}
              </span>
              <h3 className="font-display text-2xl font-bold uppercase">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}