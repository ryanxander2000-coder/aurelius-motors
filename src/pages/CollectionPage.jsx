
import { Link } from 'react-router-dom'
import PageContainer from '../components/layout/PageContainer.jsx'
import Breadcrumbs from '../components/navigation/Breadcrumbs.jsx'
import { brands } from '../data/brands.js'
import { getVehiclesByBrand } from '../data/vehicles.js'

function CollectionPage() {
  return (
    <main className="collection-directory">
      <PageContainer>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Collection' },
          ]}
        />

        <header className="collection-heading">
          <p className="eyebrow">The Aurelius collection</p>
          <h1>
            Choose your
            <br />
            <em>marque.</em>
          </h1>
          <p>
            A considered selection begins with a point of view. Explore each
            marque and its fictional demonstration collection.
          </p>
        </header>

        <p className="demo-disclaimer directory-disclaimer">
          Fictional demonstration collection · No listed vehicle represents
          verified dealership stock.
        </p>

        <nav className="brand-directory" aria-label="Browse manufacturers">
          {brands.map((brand, index) => {
            const brandVehicles = getVehiclesByBrand(brand.slug)
            const count = brandVehicles.length
            const previewVehicle = brandVehicles[0]
            const previewImage = previewVehicle?.primaryImage

            return (
              <Link
                className="brand-directory-link"
                key={brand.slug}
                to={`/collection/${brand.slug}`}
                aria-label={`Explore ${brand.name}, ${count} demonstration vehicles`}
              >
                <div className="brand-directory-image">
                  {previewImage && (
                    <img
                      src={previewImage.src}
                      alt=""
                      loading="lazy"
                    />
                  )}
                  <span className="brand-directory-image-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="brand-directory-image-count">
                    {String(count).padStart(2, '0')} vehicles
                  </span>
                </div>

                <div className="brand-directory-copy">
                  <div className="brand-directory-title">
                    <span className="brand-directory-identity">
                      <img
                        className={`brand-directory-logo brand-directory-logo--${brand.slug}`}
                        src={brand.logoUrl}
                        alt={brand.logoAlt}
                        loading="lazy"
                      />
                      <span className="brand-directory-name">
                        {brand.name}
                      </span>
                    </span>
                    <span
                      className="brand-directory-arrow"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </div>

                  <div className="brand-directory-details">
                    <span className="brand-directory-descriptor">
                      {brand.descriptor}
                    </span>
                    <span className="brand-directory-meta">
                      {count > 0
                        ? `${count} demonstration ${count === 1 ? 'vehicle' : 'vehicles'}`
                        : 'Selection in development'}
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </nav>
      </PageContainer>
    </main>
  )
}

export default CollectionPage
