import EditorialPage from '../components/pages/EditorialPage.jsx'

function NotFoundPage({
  eyebrow = 'Page not found',
  title = 'This road',
  accent = 'ends here.',
  description = 'The page you are looking for may have moved or is not part of this experience.',
}) {
  return (
    <EditorialPage
      eyebrow={eyebrow}
      title={title}
      accent={accent}
      description={description}
      imageCaption="Aurelius Motors"
      actionLabel="Return to Home"
      actionTo="/"
    />
  )
}

export default NotFoundPage
