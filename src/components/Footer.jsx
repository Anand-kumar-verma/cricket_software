import { IMAGES } from '../data/images'
import { BRAND } from '../data/mock'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bar">
        <div className="footer-links"><a>Terms and Conditions</a><a>Responsible Gaming</a></div>
        <div className="support">24X7 Support</div>
        <div />
      </div>
      <div className="footer-info">
        <div className="secure">
          <img src={IMAGES.secure} alt="Secure" />
          <div><b>100% SAFE</b><div>Protected connection and encrypted data.</div></div>
        </div>
        <div className="footer-badges">
          <span className="fb">18+</span><span className="fb">G</span><span className="fb">gt</span>
        </div>
      </div>
      <div className="copyright">© Copyright {new Date().getFullYear()}. All Rights Reserved. Powered by {BRAND.poweredBy}.</div>
    </footer>
  )
}
