import './countStyling.css';
import elemntor from '../../assets/optimized/elementor-work.svg';

/**
 * The old site displayed "15+ years" and "1100+ projects" in different places,
 * but neither figure could be verified. Non-numeric facts are shown instead
 * until the business confirms the numbers.
 */
const CountSection = () => {
  return (
    <section className="countSection" aria-labelledby="at-a-glance">
      <div className="container">
        <div className="col-lg-7 mx-auto">
          <h2 id="at-a-glance" className="visually-hidden">
            Azhar Suhail Equipment Repairing at a glance
          </h2>
          <div className="countSectionContainer">
            <div className="row">
              <div className="col-lg-6">
                <div className="countNumberContent">
                  <p className="mdHeading">Dubai</p>
                  <p className="mainText">
                    workshop in <br /> Ras Al Khor
                  </p>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="countNumberContent">
                  <p className="mdHeading">B2B</p>
                  <p className="mainText">
                    commercial and <br /> industrial clients
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <img
        src={elemntor}
        alt=""
        aria-hidden="true"
        className="countElementorImg"
        loading="lazy"
        decoding="async"
      />
    </section>
  );
};

export default CountSection;
