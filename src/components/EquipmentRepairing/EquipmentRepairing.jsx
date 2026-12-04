import { Link } from 'react-router-dom';
import './EquipmentRepairing.css';

const EquipmentRepairing = () => {
  return (
    <section className="EquipmentRepairing">
      <div className="container">
        <div className="col-lg-10 mx-auto">
          <div className="EquipmentRepairingTextContent">
            <h2 className="mdHeading">
              Azhar Suhail Equipment Repairing
              <span>Motor, pump and generator repair in Dubai.</span>
            </h2>

            <p className="mainText" data-aos="fade-up" data-aos-duration="2000">
              &quot;We keep industrial equipment moving with motor rewinding and
              repair work carried out at our Ras Al Khor workshop. Every job
              starts with an inspection and a quotation, so you know what is
              being done before work begins.&quot;
            </p>
            <p
              className="founterText"
              data-aos="fade-up"
              data-aos-duration="2500"
            >
              — Founder
            </p>

            <div
              className="heroBtn"
              data-aos="fade-up"
              data-aos-duration="3000"
            >
              <Link to="/contact-us" className="mainBtn">
                Request a quotation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EquipmentRepairing;
