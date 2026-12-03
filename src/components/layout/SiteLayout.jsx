import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

function SiteLayout() {
  const location = useLocation()

  return (
    <div className="site-shell">
      <Header />
      <div className="route-transition" key={location.pathname}>
        <Outlet />
      </div>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

export default SiteLayout
