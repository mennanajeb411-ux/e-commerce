
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">
          <h2>Menna N</h2>
          <p>
            Discover the latest fashion trends and shop your favorite
            styles with confidence.
          </p>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-box">
          <h3>Customer Service</h3>
          <a href="#">FAQ</a>
          <a href="#">Shipping</a>
          <a href="#">Returns</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div className="footer-box">
          <h3>Contact</h3>
          <p>📍 Riyadh, Saudi Arabia</p>
          <p>📞 +966 500 000 000</p>
          <p>✉️ menna@gmail.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Menna N | All Rights Reserved
      </div>

    </footer>
  );
}

export default Footer;