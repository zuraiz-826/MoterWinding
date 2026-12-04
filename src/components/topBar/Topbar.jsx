import { FaLocationDot, FaPhone, FaEnvelope } from 'react-icons/fa6';
import { business, telHref, mailtoHref } from '../../config/business';
import './topbar.css';

const Topbar = () => {
  return (
    <div className="topBarContainer">
      <div className="container-lg">
        <div className="topBar">
          <div className="topBarLeft">
            <a
              href={business.mapLink}
              className="locationText"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLocationDot className="locationIcon" aria-hidden="true" />
              {business.address.full}
            </a>
            <a href={telHref} className="locationText phoneNumberText">
              <FaPhone className="locationIcon" aria-hidden="true" />
              <span>{business.phoneDisplay}</span>
            </a>
            <a
              href={mailtoHref}
              className="locationText phoneNumberText"
            >
              <FaEnvelope className="locationIcon" aria-hidden="true" />
              <span>{business.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
