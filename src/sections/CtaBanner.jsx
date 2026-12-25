import CallButton from '../components/CallButton.jsx'

export default function CtaBanner() {
  return (
    <div className="bg-navy py-10">
      <div className="container-x flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="font-display text-3xl font-bold uppercase">Ready for your first lesson?</p>
        <CallButton>Call to Book</CallButton>
      </div>
    </div>
  )
}