import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { business } from '../../config/business';
import heroImage from '../../assets/fan-motor-winding-service-5.jpg';
import './herosection.css';

const Herosection = () => {
  return (
    <section className="heroSection" id="hero">
      <img
        src={heroImage}
        alt="Electric motor stator with copper windings on a workshop bench in Ras Al Khor, Dubai"
        width="1000"
        height="667"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        className="heroVideo"
      />
      <div className="heroContent">
        <h1 className="heroHeading">
          Expert Motor Rewinding Service In Dubai
        </h1>
        <p className="mainText">
          We provide repair services for electric motors, pool pumps,
          submersible pumps, water pumps, generators, bar bending machines and
          more, with the work assessed and quoted before repair.
        </p>
        <div className="heroBtn">
          <Link to="/#services" className="mainBtn strokeBtn">
            See our services
          </Link>
          <a
            href={business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mainBtn whatsappBtn"
          >
            <FaWhatsapp className="whatsappIcon" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Herosection;
