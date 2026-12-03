import EditorialPage from '../components/pages/EditorialPage.jsx'
import { useSearchParams } from 'react-router-dom'
import { getVehicleBySlug } from '../data/vehicles.js'

function ContactPage() {
  const [searchParams] = useSearchParams()
  const requestedVehicle = getVehicleBySlug(searchParams.get('vehicle'))

  return (
    <EditorialPage
      eyebrow={requestedVehicle ? 'Vehicle enquiry' : 'Contact'}
      title={requestedVehicle ? 'Enquire about this' : 'Begin a'}
      accent={requestedVehicle ? 'vehicle.' : 'conversation.'}
      description={
        requestedVehicle
          ? `Your enquiry is about the fictional ${requestedVehicle.year} ${requestedVehicle.brand} ${requestedVehicle.model} demonstration vehicle. This portfolio concept does not yet accept or send enquiries.`
          : 'Aurelius Motors is an independent portfolio concept. Contact details and enquiry options will be introduced as the project takes shape.'
      }
      imageCaption="Aurelius Motors · JGMNR concept"
      actionLabel="Return to Home"
      actionTo="/"
    />
  )
}

export default ContactPage
