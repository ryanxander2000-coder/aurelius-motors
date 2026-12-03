import { Link } from 'react-router-dom'
import PageContainer from '../layout/PageContainer.jsx'

function EditorialPage({
  eyebrow,
  title,
  accent,
  description,
  image,
  imageAlt,
  imageCaption,
  actionLabel = 'Return to Home',
  actionTo = '/',
}) {
  return (
    <main className="editorial-page">
      <PageContainer className="editorial-page-inner">
        <section className="editorial-page-copy" aria-labelledby="page-title">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="page-title">
            {title} <em>{accent}</em>
          </h1>
          <span className="gold-rule editorial-page-rule" aria-hidden="true" />
          <p className="editorial-page-description">{description}</p>
          <Link className="collection-link" to={actionTo}>
            {actionLabel}
            <span className="collection-link-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </section>
        <aside className="editorial-page-visual" aria-label={imageCaption}>
          {image ? (
            <img src={image} alt={imageAlt} />
          ) : (
            <div className="editorial-page-monogram" aria-hidden="true">
              A<span>M</span>
            </div>
          )}
          <span className="editorial-page-caption">{imageCaption}</span>
        </aside>
      </PageContainer>
    </main>
  )
}

export default EditorialPage
