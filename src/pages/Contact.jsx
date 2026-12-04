import { Link } from 'react-router-dom';
import {
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
} from 'react-icons/fa6';
import PageMeta from '../components/Seo/PageMeta';
import Location from '../components/Location/Location';
import { business, telHref, mailtoHref } from '../config/business';
import { CONTACT_META } from '../config/routes';
import './contact.css';

const Contact = () => {
  return (
    <>
      <PageMeta
        title={CONTACT_META.title}
        description={CONTACT_META.description}
        path={CONTACT_META.path}
      />

      <header className="innerHero contactHero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumbNav">
            <ol className="breadcrumbList">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-current="page">Contact Us</li>
            </ol>
          </nav>

          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <h1 className="innerHeroHeading">
                Contact Azhar Suhail Equipment Repairing
              </h1>
              <p className="innerHeroText">
                Call, WhatsApp or send an enquiry about motor rewinding, pump
                repair, generator servicing or bar bending motor repair. Our
                workshop is in Ras Al Khor Industrial Area, Dubai.
              </p>
            </div>
            <div className="col-lg-5">
              <div className="contactQuickCard">
                <a href={telHref} className="quickLink">
                  <span className="quickIcon" aria-hidden="true">
                    <FaPhone />
                  </span>
                  <span>
                    <strong>Phone</strong>
                    <span className="quickValue">
                      {business.phoneDisplay}
                    </span>
                  </span>
                </a>
                <a
                  href={business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quickLink"
                >
                  <span className="quickIcon quickIconGreen" aria-hidden="true">
                    <FaWhatsapp />
                  </span>
                  <span>
                    <strong>WhatsApp</strong>
                    <span className="quickValue">Send a message</span>
                  </span>
                </a>
                <a href={mailtoHref} className="quickLink">
                  <span className="quickIcon" aria-hidden="true">
                    <FaEnvelope />
                  </span>
                  <span>
                    <strong>Email</strong>
                    <span className="quickValue">{business.email}</span>
                  </span>
                </a>
                <a
                  href={business.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quickLink"
                >
                  <span className="quickIcon" aria-hidden="true">
                    <FaLocationDot />
                  </span>
                  <span>
                    <strong>Workshop</strong>
                    <span className="quickValue">
                      {business.address.street}, {business.address.locality}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="contactMeta">
            <p>
              <strong>Address:</strong> {business.address.full}
            </p>
            <p>
              <strong>Opening hours:</strong> Call or WhatsApp to confirm
              current workshop hours.
            </p>
          </div>
        </div>
      </header>

      <Location />
    </>
  );
};

export default Contact;
