const points = ['ADI approved', '10+ years on Dublin roads', 'Dual-control car', 'Door-to-door pickup']

export default function TrustStrip() {
  return (
    <div className="border-y border-line bg-navy">
      <ul className="container-x grid grid-cols-2 gap-4 py-5 text-sm font-semibold lg:grid-cols-4">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-accent">✔</span>
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}