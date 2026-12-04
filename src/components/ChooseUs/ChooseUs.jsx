import './ChooseUs.css';
import elemntor from '../../assets/optimized/elementor-work.svg';

const ChooseUs = () => {
  return (
    <section className="aboutus ChooseUsSection">
      <img
        src={elemntor}
        alt=""
        aria-hidden="true"
        className="elementorImg"
        loading="lazy"
        decoding="async"
      />
      <div className="col-lg-7 mx-lg-auto">
        <div className="chooseUsContent">
          <h2 className="mdHeading">Why Choose Us?</h2>
          <ul className="orderList">
            <li className="mainText">
              A workshop in Ras Al Khor Industrial Area, Dubai.
            </li>
            <li className="mainText">
              Motor rewinding, pump repair and generator servicing from one
              team.
            </li>
            <li className="mainText">
              An inspection and quotation before repair work begins.
            </li>
            <li className="mainText">
              Support for commercial, industrial and hospitality customers.
            </li>
          </ul>
          <p className="mainText mx-auto">
            <span>Next step</span>
            Contact us with the equipment details and symptoms to arrange an
            inspection.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ChooseUs;
