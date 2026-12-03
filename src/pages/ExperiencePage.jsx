import EditorialPage from '../components/pages/EditorialPage.jsx'
import editorialCar from '../assets/editorial-car.jpg'

function ExperiencePage() {
  return (
    <EditorialPage
      eyebrow="The Aurelius experience"
      title="More than the"
      accent="destination."
      description="From the first moment of discovery to the details that shape a decision, the experience is being designed to feel personal, unhurried and considered."
      image={editorialCar}
      imageAlt="Close editorial view of a yellow performance car"
      imageCaption="A considered point of view"
      actionLabel="Get in Touch"
      actionTo="/contact"
    />
  )
}

export default ExperiencePage
