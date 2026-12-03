import EditorialPage from '../components/pages/EditorialPage.jsx'
import heroLineup from '../assets/hero-lineup.jpg'

function AboutPage() {
  return (
    <EditorialPage
      eyebrow="A different point of view"
      title="The art of"
      accent="choosing well."
      description="Aurelius Motors is a fictional dealership concept by JGMNR, imagined around a simple idea: exceptional automobiles deserve to be considered with care, and presented with intention."
      image={heroLineup}
      imageAlt="A performance car in a dark, atmospheric showroom"
      imageCaption="Aurelius Motors · An independent concept"
      actionLabel="Explore the Experience"
      actionTo="/experience"
    />
  )
}

export default AboutPage
