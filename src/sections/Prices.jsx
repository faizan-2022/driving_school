import Section from '../components/Section.jsx'
import { plans } from '../data/content.js'
import { site } from '../data/site.js'

export default function Prices() {
  return (
    <Section id="prices" title="Prices" intro="Clear, simple pricing. Pay per lesson or book a package.">
      <ul className="grid items-center gap-6 pt-3 lg:grid-cols-3 lg:gap-0">
        {plans.map((plan) => (
          <li key={plan.name} className={`relative p-8 ${plan.popular ? 'bg-accent text-ink lg:py-12' : 'bg-surface'}`}>
            {plan.popular && (
              <p className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-4 py-1 text-xs font-bold uppercase tracking-widest text-ink">
                Most popular
              </p>
            )}
            <h3 className="text-sm font-bold uppercase tracking-widest">{plan.name}</h3>
            <p className="mt-4 font-display text-6xl font-bold">
              <span className="align-top text-3xl">€</span>
              {plan.price}
            </p>
            <p className={plan.popular ? '' : 'text-muted'}>{plan.unit}</p>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span aria-hidden="true" className={plan.popular ? '' : 'text-accent'}>✔</span>
                  {feature}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm italic text-muted">
        * Prices are indicative. Call {site.phone} for current rates and availability.
      </p>
    </Section>
  )
}