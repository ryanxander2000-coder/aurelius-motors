import { Link } from 'react-router-dom'

const priceFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('en-IN')

function VehicleCard({ vehicle }) {
  const image = vehicle.primaryImage

  return (
    <article className="vehicle-card">
      <Link
        className="vehicle-card-link"
        to={`/vehicles/${vehicle.slug}`}
        aria-label={`View ${vehicle.year} ${vehicle.brand} ${vehicle.model} ${vehicle.variant}`}
      >
        <div className="vehicle-card-image-wrap">
          <img
            src={image.src}
            alt={image.alt}
            className="vehicle-card-image"
            loading="lazy"
          />
          <span className="vehicle-availability">{vehicle.availability}</span>
          <span className="vehicle-card-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
        <div className="vehicle-card-copy">
          <p className="vehicle-card-meta">
            {vehicle.year} <span>·</span> {vehicle.variant}
          </p>
          <h2>{vehicle.model}</h2>
          <p className="vehicle-card-price">{priceFormatter.format(vehicle.price)}</p>
          <div className="vehicle-card-facts">
            <span>{numberFormatter.format(vehicle.odometerKm)} km</span>
            <span>{vehicle.previousOwnerCount} previous owner{vehicle.previousOwnerCount === 1 ? '' : 's'}</span>
          </div>
        </div>
      </Link>
      <p className="vehicle-card-credit">
        <a
          href={image.sourceUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Photo by ${image.author}, licensed ${image.license}; view source`}
        >
          Photo: {image.author} · {image.license}
        </a>
      </p>
    </article>
  )
}

export default VehicleCard
