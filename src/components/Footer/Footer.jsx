import { Link } from 'react-router-dom';
import { FaEnvelope, FaLocationDot, FaPhone } from 'react-icons/fa6';
import { business, telHref, mailtoHref } from '../../config/business';
import { SERVICES } from '../../config/routes';
import { INDUSTRIES } from '../../data/industries';
import './footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="footerBarnd">
              <Link className="navbar-brand" to="/">
                <span className="brandName"> Azhar Suhail </span> Equipment
                Repairing
              </Link>
              <p className="mainText">
                Motor, pump and generator repair in Ras Al Khor, Dubai.
              </p>

              <a href={telHref} className="phoneNumberText">
                <FaPhone className="locationIcon" aria-hidden="true" />
                <span>{business.phoneDisplay}</span>
              </a>
              <a href={mailtoHref} className="phoneNumberText">
                <FaEnvelope className="locationIcon" aria-hidden="true" />
                <span>{business.email}</span>
              </a>
              <a
                href={business.mapLink}
                className="phoneNumberText"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLocationDot className="locationIcon" aria-hidden="true" />
                <span>{business.address.full}</span>
              </a>
            </div>
          </div>

          <div className="col-lg-2">
            <div className="footerLinksCol">
              <h2 className="mdHeading">Quick Links</h2>
              <ul className="footerLinkList">
                <li>
                  <Link className="footerLink" to="/">
                    Home
                  </Link>
                </li>
                <li>
                  <Link className="footerLink" to="/#about">
                    About
                  </Link>
                </li>
                <li>
                  <Link className="footerLink" to="/#services">
                    Business &amp; Services
                  </Link>
                </li>
                <li>
                  <Link className="footerLink" to="/contact-us">
                    Get in touch
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-3">
            <div className="footerLinksCol">
              <h2 className="mdHeading">Services</h2>
              <ul className="footerLinkList">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link className="footerLink" to={service.path}>
                      {service.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-lg-3">
            <div className="footerLinksCol">
              <h2 className="mdHeading">Industries</h2>
              <ul className="footerLinkList">
                {INDUSTRIES.map((industry) => (
                  <li key={industry.id}>
                    <Link className="footerLink" to={`/#${industry.id}`}>
                      {industry.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="copyright">
          <p className="mainText">
            Copyright &copy; {new Date().getFullYear()} All Rights Reserved by
            Azhar Suhail Equipment Repairing
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
