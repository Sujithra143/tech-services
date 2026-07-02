import {
  Mail,
  MapPin,
  Phone
} from "lucide-react";
import {
  FaLinkedin,
  FaInstagram,
  FaTwitter,
  FaGithub
} from "react-icons/fa";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column company">
          <h2>
            NEXORA
          </h2>
          <p>
            Technology solutions partner delivering
            innovative digital products through Web,
            AI, Mobile and Cloud technologies.
          </p>
          <div className="social-icons">
            <Link to="/contact">
              <FaLinkedin />
            </Link>

            <Link to="/contact">
              <FaInstagram />
            </Link>

            <Link to="/contact">
              <FaTwitter />
            </Link>

            <Link to="/contact">
              <FaGithub />
            </Link>
          </div>
        </div>

        <div className="footer-column">
          <h3>
            Services
          </h3>
          <ul>
            <li>
              <Link to="services/web-development">
                Website Development
              </Link>
            </li>
            <li>
              <Link to="services/ai">
                Artificial Intelligence
              </Link>
            </li>
            <li>
              <Link to="services/mobile">
                Mobile Applications
              </Link>
            </li>
            <li>
              <Link to="services/cloud">
                Cloud Solutions
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>
            Company
          </h3>
          <ul>
            <li>
              <Link to="/about">
                About Nexora
              </Link>
            </li>
            <li>
              <Link to="/about">
                Our Team
              </Link>
            </li>
            <li>
              <Link to="/contact">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/contact">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>
            Solutions
          </h3>
          <ul>
            <li>
              Enterprise Solutions
            </li>
            <li>
              Digital Transformation
            </li>
            <li>
              AI Automation
            </li>
            <li>
              Cloud Infrastructure
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>
            Contact
          </h3>
          <div className="contact-item">
            <Mail />
            <span>
              nerora123@nexora.com
            </span>
          </div>
          <div className="contact-item">
            <Phone />
            <span>
              +91 8086115458
            </span>
          </div>
          <div className="contact-item">
            <MapPin />
            <span>
              Kerala, India
            </span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Nexora Technologies. All Rights Reserved.
        </p>
        <div className="footer-links">
          <Link to="/">
            Privacy Policy
          </Link>
          &nbsp; | &nbsp;
          <Link to="/">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  )
}
export default Footer;