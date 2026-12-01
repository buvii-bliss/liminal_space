import logo from '../assets/img/logo2.png'
import { Link } from 'react-router-dom'

const footerLinks = [
  ['Projects', '/projects'],
  ['Studio', '/studio'],
  ['Services', '/services'],
  ['Contact', '/contact'],
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" aria-label="Liminal Spaces home">
              <img src={logo} alt="Liminal Spaces — Design, Plan, Transform" loading="lazy" />
            </Link>
            <p>Designing spaces that feel like they have always belonged.</p>
          </div>

          <div className="footer-column">
            <h2>Explore</h2>
            {footerLinks.map(([label, to]) => <Link to={to} key={to}>{label}</Link>)}
          </div>

          <div className="footer-column">
            <h2>Visit</h2>
            <p>Kanniyakumari<br />Tamil Nadu, India</p>
            <a href="mailto:hello@liminalspaces.in">hello@liminalspaces.in</a>
            <p>Visits by appointment</p>
          </div>

          <div className="footer-column">
            <h2>Follow</h2>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest ↗</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Liminal Spaces Studio</span>
          <span>Designed with intention, in Kanniyakumari.</span>
          <Link to="/">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
