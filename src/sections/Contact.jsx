import CallButton from '../components/CallButton.jsx'
import ExternalLink from '../components/ExternalLink.jsx'
import Section from '../components/Section.jsx'
import { site } from '../data/site.js'

export default function Contact() {
  const details = [
    ['Instructor', site.instructor],
    ['ADI Number', site.adi],
    ['Email', <a key="email" href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a>],
    ['Location', site.location],
    ['Website', <ExternalLink key="web" href={site.website}>{new URL(site.website).host}</ExternalLink>],
    ['Phone', <a key="phone" href={site.phoneHref} className="hover:text-accent">{site.phone}</a>],
  ]

  return (
    <Section id="contact" title="Contact" alt intro="No forms and no waiting. Call or email and speak to your instructor directly.">
      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        {/* Styled like a big L plate "call card" */}
        <div className="flex flex-col items-start justify-between gap-8 bg-accent p-8 text-ink">
          <p className="font-display text-4xl font-bold uppercase leading-none">Book your lesson today</p>
          <a href={site.phoneHref} className="font-display text-5xl font-bold">{site.phone}</a>
          <CallButton className="border-2 border-ink">Call or Book</CallButton>
        </div>
        <dl className="grid gap-0.5 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label} className="bg-base p-6">
              <dt className="text-xs font-bold uppercase tracking-widest text-muted">{label}</dt>
              <dd className="mt-2 break-words text-lg font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}