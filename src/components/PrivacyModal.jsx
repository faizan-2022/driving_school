import { site } from '../data/site.js'
import ExternalLink from './ExternalLink.jsx'

const blocks = [
  ['Who we are', `${site.name}, ${site.location}. Contact: ${site.email}.`],
  ['What this site collects', 'This site has no forms, accounts, analytics or advertising, and it sets no cookies.'],
  ['Server logs', 'Our hosting provider may record your IP address, browser type and the time of your visit to keep the site secure. Our legal basis is legitimate interest. Retention depends on the provider.'],
  ['Calls and emails', 'If you call or email us, we use your details only to reply and arrange lessons, and keep them no longer than needed.'],
  ['Sharing', 'We do not sell your data. Our hosting, email and phone providers process it on our behalf or to deliver their service.'],
  ['Your rights', 'You can ask to see, correct, delete or restrict your data, or object to its use. Email us to do so.'],
]

export default function PrivacyModal({ ref }) {
  const close = () => ref.current.close()

  return (
    <dialog
      ref={ref}
      aria-labelledby="privacy-title"
      // a click on the backdrop targets the dialog element itself
      onClick={(event) => event.target === event.currentTarget && close()}
      className="m-auto max-h-[85dvh] w-[min(40rem,92vw)] border border-line bg-surface text-text"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="privacy-title" className="font-display text-3xl font-bold uppercase">Privacy Policy</h2>
          <button type="button" onClick={close} aria-label="Close privacy policy" className="size-10 text-3xl text-accent">×</button>
        </div>
        {blocks.map(([title, text]) => (
          <section key={title} className="mt-5">
            <h3 className="font-bold">{title}</h3>
            <p className="text-muted">{text}</p>
          </section>
        ))}
        <p className="mt-5 text-muted">
          You can also complain to the{' '}
          <ExternalLink href="https://www.dataprotection.ie">Data Protection Commission</ExternalLink>.
        </p>
      </div>
    </dialog>
  )
}