import { Link } from 'react-router-dom';
import { MdArrowForwardIos } from 'react-icons/md';
import { SERVICES, HOME_SERVICE_SLUGS } from '../../config/routes';
import { SERVICE_IMAGES } from '../../data/images';
import './services.css';

const homeServices = HOME_SERVICE_SLUGS.map((slug) =>
  SERVICES.find((service) => service.slug === slug),
).filter(Boolean);

const Services = () => {
  return (
    <section className="servicesSection" id="services">
      <div className="container">
        <h2 className="mdHeading">Business and Services</h2>
        <p className="servicesAlso">
          Need electric motor repair?{' '}
          <Link to="/electric-motor-repair-dubai">
            See our electric motor repair service
          </Link>
        </p>

        <div className="row">
          {homeServices.map((service) => (
            <div className="col-lg-4 col-sm-6" key={service.slug}>
              <Link
                to={service.path}
                className="card serviceCard"
                aria-label={`${service.cardTitle} — view service details`}
              >
                <img
                  src={SERVICE_IMAGES[service.imageKey]}
                  className="card-img-top"
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="card-body">
                  <h3 className="smHeading">{service.cardTitle}</h3>
                  <span className="arrowIconContainer" aria-hidden="true">
                    <MdArrowForwardIos className="arrowIcon" />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
