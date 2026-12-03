import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/navigation/Breadcrumbs.jsx'
import PageContainer from '../components/layout/PageContainer.jsx'
import { getBrandBySlug } from '../data/brands.js'
import { getVehicleBySlug } from '../data/vehicles.js'
import NotFoundPage from './NotFoundPage.jsx'

const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('en-IN')

function VehicleDetailPage() {
  const { vehicleSlug } = useParams()
  const vehicle = getVehicleBySlug(vehicleSlug)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [fadingImageIndex, setFadingImageIndex] = useState(null)

  if (!vehicle) {
    return <NotFoundPage />
  }

  const brand = getBrandBySlug(vehicle.brandSlug)
  const selectedImage = vehicle.imageGallery[selectedImageIndex]
  const enquirySubject = `Vehicle Enquiry — ${vehicle.manufacturer} ${vehicle.model} ${vehicle.variant}`
  const enquiryBody = [
    'Hello,',
    '',
    'I am interested in enquiring about the following vehicle listed on Aurelius Motors.',
    '',
    'Vehicle Details:',
    '',
    `- Manufacturer: ${vehicle.manufacturer}`,
    `- Model: ${vehicle.model}`,
    `- Variant: ${vehicle.variant}`,
    `- Manufacturing Year: ${vehicle.manufacturingYear}`,
    `- Asking Price: ${priceFormatter.format(vehicle.askingPriceInr)}`,
    `- Odometer Reading: ${numberFormatter.format(vehicle.odometerKm)} km`,
    `- Registration Number: ${vehicle.registrationNumber}`,
    '',
    'I would like to know more about its availability, condition and arrange a viewing.',
    '',
    'Please get in touch with me regarding this vehicle.',
    '',
    'Thank you.',
  ].join('\n')
  const enquiryUrl = `mailto:jgmnrfounder@gmail.com?subject=${encodeURIComponent(enquirySubject)}&body=${encodeURIComponent(enquiryBody)}`
  const specifications = [
    ['Registration', vehicle.registrationNumber],
    ['Odometer', `${numberFormatter.format(vehicle.odometerKm)} km`],
    ['Previous owners', String(vehicle.previousOwnerCount)],
    ['Fuel', vehicle.fuelType],
    ['Transmission', vehicle.transmission],
    ['Engine', vehicle.engineCapacity],
    ['Power', vehicle.powerOutput],
    ['Torque', vehicle.torque],
    ['Drivetrain', vehicle.drivetrain],
  ]

  function selectGalleryImage(index) {
    if (index === selectedImageIndex) {
      return
    }

    setFadingImageIndex(selectedImageIndex)
    setSelectedImageIndex(index)
  }

  return (
    <main className="vehicle-detail">
      <PageContainer>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Collection', to: '/collection' },
            { label: brand.name, to: `/collection/${brand.slug}` },
            { label: vehicle.model },
          ]}
        />
        <p className="demo-disclaimer detail-disclaimer">
          Fictional demonstration record · Photography and all vehicle
          information are illustrative, not verified stock.
        </p>
        <section className="vehicle-detail-hero" aria-labelledby="vehicle-title">
          <figure className="vehicle-detail-photo">
            <div className="vehicle-detail-image-wrap">
              {fadingImageIndex !== null && (
                <img
                  className="vehicle-detail-image is-transitioning-out"
                  src={vehicle.imageGallery[fadingImageIndex].src}
                  alt=""
                  aria-hidden="true"
                  onAnimationEnd={() => setFadingImageIndex(null)}
                />
              )}
              <img
                key={selectedImage.src}
                className="vehicle-detail-image is-current"
                src={selectedImage.src}
                alt={selectedImage.alt}
              />
              <span className="vehicle-availability detail-availability">
                {vehicle.availability}
              </span>
            </div>
            <figcaption className="vehicle-image-credit">
              Model photograph ·{' '}
              <a
                href={selectedImage.sourceUrl}
                target="_blank"
                rel="noreferrer"
              >
                {selectedImage.author} · {selectedImage.license}
              </a>
            </figcaption>
          </figure>
          <div className="vehicle-detail-heading">
            <p className="eyebrow">
              {vehicle.manufacturer} · {vehicle.manufacturingYear}
            </p>
            <h1 id="vehicle-title">
              {vehicle.model}
              <em>{vehicle.variant}</em>
            </h1>
            <p className="vehicle-detail-price">
              {priceFormatter.format(vehicle.askingPriceInr)}
            </p>
            <p className="vehicle-detail-summary">
              {numberFormatter.format(vehicle.odometerKm)} km
              <span aria-hidden="true">·</span>
              {vehicle.previousOwnerCount} previous owner
              {vehicle.previousOwnerCount === 1 ? '' : 's'}
            </p>
            <a className="button button-primary vehicle-enquiry" href={enquiryUrl}>
              Enquire About This Vehicle <span aria-hidden="true">↗</span>
            </a>
            <p className="vehicle-enquiry-note">
              Your email application will open with a pre-filled enquiry.
            </p>
          </div>
        </section>

        <section className="vehicle-gallery-section" aria-labelledby="gallery-title">
          <div className="vehicle-section-heading">
            <p className="eyebrow">A closer look</p>
            <h2 id="gallery-title">Gallery</h2>
          </div>
          <div className="vehicle-gallery">
            {vehicle.imageGallery.map((image, index) => (
              <button
                className={`vehicle-gallery-thumb${selectedImageIndex === index ? ' is-selected' : ''}`}
                key={`${vehicle.slug}-image-${index}`}
                type="button"
                aria-label={`Show gallery image ${index + 1}`}
                aria-pressed={selectedImageIndex === index}
                onClick={() => selectGalleryImage(index)}
              >
                <img src={image.src} alt="" loading="lazy" />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="vehicle-information" aria-labelledby="information-title">
          <header className="vehicle-section-heading">
            <p className="eyebrow">Vehicle information</p>
            <h2 id="information-title">The details, considered.</h2>
          </header>
          <dl className="vehicle-specification-grid">
            {specifications.map(([label, value]) => (
              <div className="vehicle-specification" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className="vehicle-specification">
              <dt>Exterior</dt>
              <dd>{vehicle.exteriorColour}</dd>
            </div>
            <div className="vehicle-specification">
              <dt>Interior</dt>
              <dd>{vehicle.interiorColour}</dd>
            </div>
            <div className="vehicle-specification">
              <dt>Body type</dt>
              <dd>{vehicle.bodyType}</dd>
            </div>
          </dl>
        </section>

        <section className="vehicle-story" aria-labelledby="story-title">
          <div className="vehicle-story-copy">
            <p className="eyebrow">The story</p>
            <h2 id="story-title">A character of its own.</h2>
            <p>{vehicle.description}</p>
            <h3>Selected features</h3>
            <ul className="vehicle-feature-list">
              {vehicle.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
          <aside className="vehicle-history">
            <p className="eyebrow">Ownership &amp; history</p>
            <h2>A fictional record.</h2>
            <p>{vehicle.ownership.summary}</p>
            <ul>
              {vehicle.ownership.records.map((record) => (
                <li key={record}>{record}</li>
              ))}
            </ul>
            <h3>Service history · fictional entries</h3>
            <ul className="service-history-list">
              {vehicle.serviceHistory.map((entry) => (
                <li key={`${entry.date}-${entry.detail}`}>
                  <span>{entry.date}</span>
                  {entry.detail}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <footer className="vehicle-detail-footer">
          <p>Illustrative vehicle and history details for a fictional concept.</p>
          <Link className="collection-link" to={`/collection/${brand.slug}`}>
            More from {brand.name}
            <span className="collection-link-arrow" aria-hidden="true">↗</span>
          </Link>
        </footer>
      </PageContainer>
    </main>
  )
}

export default VehicleDetailPage
