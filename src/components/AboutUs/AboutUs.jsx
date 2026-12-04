import { business } from '../../config/business';
import './aboutus.css';

const AboutUs = () => {
  return (
    <section className="aboutus" id="about">
      <div className="container">
        <div className="col-lg-10 mx-auto">
          <h2 className="mdHeading" data-aos="fade-up" data-aos-duration="1000">
            Who We Are?
          </h2>
          <p className="mainText" data-aos="fade-up" data-aos-duration="1000">
            Based in Ras Al Khor Industrial Area, {business.name} provides motor
            rewinding and repair services for commercial and industrial
            customers across Dubai. We focus on clear assessments, practical
            repairs and straightforward communication from the first enquiry to
            handover.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
