import { Link } from 'react-router-dom';
import {
  FaWhatsapp,
  FaPhone,
  FaLocationDot,
  FaArrowRight,
} from 'react-icons/fa6';
import PageMeta from '../Seo/PageMeta';
import { business, telHref } from '../../config/business';
import { SERVICES } from '../../config/routes';
import { SERVICE_IMAGES } from '../../data/images';
import './servicepage.css';

const ServicePage = ({ service }) => {
  const image = SERVICE_IMAGES[service.imageKey];
  const relatedServices = SERVICES.filter((item) =>
    service.related.includes(item.slug),
  );

  return (
    <>
      <PageMeta
        title={service.title}
        description={service.description}
        path={service.path}
      />

      <article className="servicePage">
        <header className="innerHero serviceHero">
          <div className="container">
            <nav aria-label="Breadcrumb" className="breadcrumbNav">
              <ol className="breadcrumbList">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-current="page">{service.navLabel}</li>
              </ol>
            </nav>

            <div className="row align-items-center serviceHeroRow">
              <div className="col-lg-7">
                <h1 className="innerHeroHeading">{service.h1}</h1>
                <p className="innerHeroText">{service.heroText}</p>
                <div className="heroCtas">
                  <a
                    href={business.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mainBtn whatsappBtn"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    WhatsApp us
                  </a>
                  <a href={telHref} className="mainBtn serviceCallBtn">
                    <FaPhone aria-hidden="true" />
                    Call {business.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="col-lg-5">
                <img
                  src={image}
                  alt={service.imageAlt}
                  className="serviceHeroImage"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </header>

        <section className="serviceContentSection">
          <div className="container">
            <div className="row g-5">
              <div className="col-lg-7">
                <h2 className="serviceH2">What this service covers</h2>
                {service.intro.map((paragraph) => (
                  <p className="serviceText" key={paragraph}>
                    {paragraph}
                  </p>
                ))}

                <h2 className="serviceH2 serviceSpacedHeading">
                  Common problems we assess
                </h2>
                <ul className="serviceList">
                  {service.problems.map((problem) => (
                    <li key={problem}>{problem}</li>
                  ))}
                </ul>
              </div>

              <aside className="col-lg-5">
                <div className="equipmentCard">
                  <h2 className="serviceH2 equipmentHeading">
                    Equipment we handle
                  </h2>
                  <ul className="serviceList equipmentList">
                    {service.equipment.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="workshopBlock">
                    <h3>Workshop location</h3>
                    <p>{business.address.full}</p>
                    <a
                      href={business.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get directions
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="processSection">
          <div className="container">
            <h2 className="serviceH2 processHeading">How a repair is handled</h2>
            <ol className="processGrid">
              {service.process.map((step, index) => (
                <li className="processStep" key={step.title}>
                  <span className="stepNumber" aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="industriesSection">
          <div className="container">
            <div className="row g-4 align-items-center">
              <div className="col-lg-5">
                <h2 className="serviceH2">Industries served</h2>
                <p className="serviceText mb-0">
                  We support businesses that depend on motors, pumps and
                  generators staying in service.
                </p>
              </div>
              <div className="col-lg-7">
                <ul className="industryChips">
                  {service.industries.map((industry) => (
                    <li key={industry}>{industry}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="ctaSection">
          <div className="container ctaInner">
            <div>
              <h2>Need help with this repair?</h2>
              <p>{service.ctaText}</p>
            </div>
            <div className="ctaActions">
              <a
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mainBtn"
              >
                <FaWhatsapp aria-hidden="true" />
                WhatsApp us
              </a>
              <a href={telHref} className="mainBtn serviceCallBtn">
                <FaPhone aria-hidden="true" />
                Call the workshop
              </a>
            </div>
          </div>
        </section>

        <section className="relatedSection">
          <div className="container">
            <h2 className="serviceH2">Related services</h2>
            <div className="relatedGrid">
              {relatedServices.map((related) => (
                <Link
                  className="relatedCard"
                  to={related.path}
                  key={related.slug}
                >
                  <img
                    src={SERVICE_IMAGES[related.imageKey]}
                    alt={related.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="relatedCardBody">
                    <h3>{related.navLabel}</h3>
                    <FaArrowRight aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>

            <p className="relatedContact">
              Not sure which service you need?{' '}
              <Link to="/contact-us">Send us the details</Link> or visit the
              workshop at{' '}
              <a
                href={business.mapLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLocationDot aria-hidden="true" /> Ras Al Khor Industrial Area
              </a>
              .
            </p>
          </div>
        </section>
      </article>
    </>
  );
};

export default ServicePage;
