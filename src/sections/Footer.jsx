import { useRef } from 'react'
import Logo from '../components/Logo.jsx'
import PrivacyModal from '../components/PrivacyModal.jsx'
import { site } from '../data/site.js'

const year = new Date().getFullYear()

export default function Footer() {
  const privacy = useRef(null)

  return (
    <footer className="border-t border-line py-8">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <Logo />
          <button type="button" onClick={() => privacy.current.showModal()} className="py-2 text-sm text-muted underline underline-offset-4 hover:text-accent">
            Privacy Policy
          </button>
        </div>
        <p className="mt-4 text-sm text-muted">
          ADI No. {site.adi} · © {site.established}–{year} {site.name} · {site.location}
        </p>
      </div>
      <PrivacyModal ref={privacy} />
    </footer>
  )
}