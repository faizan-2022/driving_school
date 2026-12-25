import ExternalLink from '../components/ExternalLink.jsx'
import FaqItem from '../components/FaqItem.jsx'
import Section from '../components/Section.jsx'
import { faqs } from '../data/content.js'

export default function Faq() {
  return (
    <Section id="faq" title="FAQ" intro="Quick answers to the questions learners ask most.">
      <div className="grid items-start gap-2 lg:grid-cols-2">
        {faqs.map((faq) => (
          <FaqItem key={faq.q} question={faq.q} answer={faq.a} />
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        Rules can change. Check the latest on the <ExternalLink href="https://www.rsa.ie">RSA website</ExternalLink>.
      </p>
    </Section>
  )
}