import Section from '../components/Section.jsx'
import { services } from '../data/content.js'

export default function Services() {
  return (
    <Section id="services" title="Our Services" alt intro="Whether you have never sat behind the wheel or just need to brush up, there is a lesson for you.">
      <ul className="grid gap-0.5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.title} className="flex flex-col items-start border-t-2 border-transparent bg-base p-8 transition hover:border-accent">
            <span aria-hidden="true" className="text-3xl">{service.icon}</span>
            <h3 className="mt-5 font-display text-2xl font-bold uppercase">{service.title}</h3>
            <p className="mb-5 mt-2 text-muted">{service.text}</p>
            <p className="mt-auto border border-accent/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
              {service.tag}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}