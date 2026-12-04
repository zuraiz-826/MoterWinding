import { Link } from 'react-router-dom';
import PageMeta from '../components/Seo/PageMeta';
import { NOT_FOUND_META, SERVICES } from '../config/routes';
import './notfound.css';

const NotFound = () => {
  return (
    <>
      <PageMeta
        title={NOT_FOUND_META.title}
        description={NOT_FOUND_META.description}
        path={NOT_FOUND_META.path}
        noindex
      />

      <section className="notFoundSection">
        <div className="container">
          <p className="notFoundCode">404</p>
          <h1 className="notFoundHeading">Page not found</h1>
          <p className="notFoundText">
            The page you are looking for may have moved or no longer exists.
            You can return to the homepage or go straight to one of our repair
            services.
          </p>
          <div className="notFoundActions">
            <Link to="/" className="mainBtn">
              Back to homepage
            </Link>
            <Link to="/contact-us" className="mainBtn notFoundSecondary">
              Contact us
            </Link>
          </div>

          <div className="notFoundLinks">
            <h2>Popular services</h2>
            <ul>
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={service.path}>{service.navLabel}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
