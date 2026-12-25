import AdiBadge from '../components/AdiBadge.jsx'
import CallButton from '../components/CallButton.jsx'
import { site } from '../data/site.js'

function RoadScene() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="A learner car driving through a city" className="aspect-4/3 w-full overflow-hidden rounded-3xl border border-line bg-card">
      <circle cx="400" cy="65" r="30" fill="#FFC629" />
      <g className="a-city" fill="#27446E">
        <rect x="10" y="150" width="46" height="110" rx="4" />
        <rect x="66" y="185" width="40" height="75" rx="4" />
        <rect x="116" y="125" width="52" height="135" rx="4" />
        <rect x="180" y="170" width="44" height="90" rx="4" />
        <rect x="250" y="150" width="46" height="110" rx="4" />
        <rect x="306" y="185" width="40" height="75" rx="4" />
        <rect x="356" y="125" width="52" height="135" rx="4" />
        <rect x="420" y="170" width="44" height="90" rx="4" />
        <rect x="490" y="150" width="46" height="110" rx="4" />
        <rect x="546" y="185" width="40" height="75" rx="4" />
        <rect x="596" y="125" width="52" height="135" rx="4" />
        <rect x="660" y="170" width="44" height="90" rx="4" />
      </g>
      <rect y="260" width="480" height="100" fill="#0B1526" />
      <path className="a-road" d="M0 325H720" stroke="#A9B8CF" strokeWidth="6" strokeDasharray="70 50" />
      <g className="a-car">
        {/* Body and windows */}
        <path d="M90 270v-55l45-12 45-60h120l55 60 45 12v55z" fill="#FFC629" />
        <path d="M155 200l35-45h45v45zM250 200v-45h45l40 45z" fill="#14325C" />
        {/* L plate, matching the logo */}
        <rect x="223" y="105" width="38" height="38" rx="8" fill="#FFC629" stroke="#14325C" strokeWidth="4" />
        <path d="M235 113h7v17h10v6h-17z" fill="#14325C" />
        {/* Tyres */}
        <g className="a-wheel">
          <circle cx="150" cy="272" r="28" fill="#0B1526" stroke="#E8EDF5" strokeWidth="7" />
          <path d="M132 272h36M150 254v36" stroke="#FFC629" strokeWidth="4" strokeLinecap="round" />
          <circle cx="150" cy="272" r="7" fill="#14325C" stroke="#FFC629" strokeWidth="3" />
        </g>
        <g className="a-wheel">
          <circle cx="340" cy="272" r="28" fill="#0B1526" stroke="#E8EDF5" strokeWidth="7" />
          <path d="M322 272h36M340 254v36" stroke="#FFC629" strokeWidth="4" strokeLinecap="round" />
          <circle cx="340" cy="272" r="7" fill="#14325C" stroke="#FFC629" strokeWidth="3" />
        </g>
      </g>
    </svg>
  )
}

// Text on the left, animation on the right (stacked, text first, on phones).
export default function Hero() {
  return (
    <section id="home" className="py-16 sm:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 font-semibold uppercase tracking-widest text-accent">Driving lessons in Dublin</p>
          <h1 className="font-display text-5xl font-bold uppercase leading-none sm:text-7xl">
            Learn to drive with confidence
          </h1>
          <h2 className="mt-4 text-xl font-semibold">Patient, structured lessons from {site.name}</h2>
          <p className="mt-4 max-w-xl text-muted">
            From your first lesson to test day, you get calm one-to-one tuition in a dual-control car, with pickup from your door.
          </p>
          <div className="mt-8 flex flex-col items-start gap-6">
            <CallButton />
            <AdiBadge />
          </div>
        </div>
        <RoadScene />
      </div>
    </section>
  )
}