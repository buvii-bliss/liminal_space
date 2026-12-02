import logo from '../assets/img/logo2.png'
import { Link } from 'react-router-dom'

const footerLinks = [
  ['Projects', '/projects'],
  ['Studio', '/studio'],
  ['Team', '/team'],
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
            <h2>Bangalore · SKDA Architects</h2>
            <p className="footer-office-address">
              No. 33 (271), 3rd Main Road, 1st Cross,<br />
              Venu Gopal Reddy Layout, Vijaya Bank Layout,<br />
              near Diana School, behind IIMB,<br />
              Arekere, Bangalore - 560076
            </p>
            <a href="tel:+919845318132">M: +91 984 531 8132</a>
            <a href="mailto:skda.architects@gmail.com">E: skda.architects@gmail.com</a>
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
          <span>Designed with intention, in Bangalore.</span>
          <Link to="/">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
