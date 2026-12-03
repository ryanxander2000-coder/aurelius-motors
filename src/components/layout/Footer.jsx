import { Link } from 'react-router-dom'
import PageContainer from './PageContainer.jsx'

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <PageContainer className="footer-inner">
        <Link className="footer-wordmark" to="/">
          Aurelius Motors
        </Link>

        <p>Considered automobiles. A more personal experience.</p>

        <span className="footer-credit">
          An independent concept by JGMNR
        </span>
      </PageContainer>
    </footer>
  )
}

export default Footer
