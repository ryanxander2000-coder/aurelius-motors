import { Link, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/navigation/Breadcrumbs.jsx'
import PageContainer from '../components/layout/PageContainer.jsx'
import VehicleCard from '../components/vehicles/VehicleCard.jsx'
import { getBrandBySlug } from '../data/brands.js'
import { getVehiclesByBrand } from '../data/vehicles.js'
import NotFoundPage from './NotFoundPage.jsx'

function BrandPage() {
  const { brandSlug } = useParams()
  const brand = getBrandBySlug(brandSlug)

  if (!brand) {
    return <NotFoundPage />
  }

  const brandVehicles = getVehiclesByBrand(brand.slug)

  return (
    <main className="brand-page">
      <PageContainer>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Collection', to: '/collection' },
            { label: brand.name },
          ]}
        />
        <header className="brand-page-header">
          <p className="eyebrow">The marque · {brandVehicles.length} demonstration {brandVehicles.length === 1 ? 'vehicle' : 'vehicles'}</p>
          <div className="brand-page-title">
            <img
              className={`brand-page-logo brand-page-logo--${brand.slug}`}
              src={brand.logoUrl}
              alt={brand.logoAlt}
            />
            <h1>{brand.name}</h1>
          </div>
          <p className="brand-descriptor">{brand.descriptor}</p>
          <p className="brand-introduction">{brand.introduction}</p>
        </header>
        {brandVehicles.length > 0 ? (
          <>
            <p className="demo-disclaimer">
              Fictional demonstration data · Model-matched photographs are illustrative and do not depict verified inventory.
            </p>
            <div className="vehicle-grid">
              {brandVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          </>
        ) : (
          <section className="brand-empty-state">
            <span className="gold-rule" aria-hidden="true" />
            <h2>A considered selection takes time.</h2>
            <p>
              There are no {brand.name} demonstration vehicles in the initial
              sample collection. This page will grow as the concept develops.
            </p>
            <Link className="collection-link" to="/collection">
              Return to the marques
              <span className="collection-link-arrow" aria-hidden="true">↗</span>
            </Link>
          </section>
        )}
      </PageContainer>
    </main>
  )
}

export default BrandPage
