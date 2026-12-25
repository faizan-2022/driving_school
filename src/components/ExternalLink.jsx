import { safeUrl } from '../utils/safeUrl.js'

export default function ExternalLink({ href, children }) {
  return (
    <a href={safeUrl(href)} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}