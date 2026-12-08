import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getVehicleBySlug } from '../data/vehicles.js'

const API = 'https://jgmnr-platform-api.jgmnrfounder.workers.dev/api/inquiries'

function ContactPage() {
  const [searchParams] = useSearchParams()
  const requestedVehicle = getVehicleBySlug(searchParams.get('vehicle'))
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setBusy(true)
    setStatus('')
    try {
      const response = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        site: 'aurelius-motors', name: data.get('name'), email: data.get('email'),
        phone: data.get('phone'), subject: requestedVehicle ? 'Vehicle enquiry' : 'Aurelius Motors enquiry',
        message: [requestedVehicle ? 'Vehicle: ' + requestedVehicle.year + ' ' + requestedVehicle.brand + ' ' + requestedVehicle.model : '', data.get('message')].filter(Boolean).join('\\n'),
        website: data.get('website')
      }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Unable to send enquiry.')
      form.reset()
      setStatus('Thank you. Your enquiry has been received.')
    } catch (error) { setStatus(error.message || 'Unable to send enquiry. Please try again.') }
    finally { setBusy(false) }
  }

  return (
    <main className="editorial-page">
      <section className="editorial-content">
        <p className="eyebrow">{requestedVehicle ? 'Vehicle enquiry' : 'Contact'}</p>
        <h1>{requestedVehicle ? 'Enquire about this' : 'Begin a'} <em>{requestedVehicle ? 'vehicle.' : 'conversation.'}</em></h1>
        <p>{requestedVehicle ? `Your enquiry is about the fictional ${requestedVehicle.year} ${requestedVehicle.brand} ${requestedVehicle.model} demonstration vehicle.` : 'Aurelius Motors is an independent automotive portfolio concept by JGMNR. Send a message to the studio.'}</p>
        <form className="aurelius-enquiry-form" onSubmit={submit}>
          <label>Name<input name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
          <label>Phone (optional)<input name="phone" type="tel" maxLength={40} autoComplete="tel" /></label>
          <label>Message<textarea name="message" rows={5} minLength={10} maxLength={5000} required defaultValue={requestedVehicle ? 'I would like to know more about this vehicle and arrange a viewing.' : ''} /></label>
          <div className="aurelius-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button className="button button-primary" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'} ↗</button>
          <p role="status" aria-live="polite">{status}</p>
        </form>
        <p className="demo-disclaimer">Aurelius Motors is a fictional portfolio concept. Vehicle records and availability are illustrative, not live dealership inventory.</p>
      </section>
    </main>
  )
}

export default ContactPage
