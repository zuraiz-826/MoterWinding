import { INDUSTRIES } from '../../data/industries';
import './Insdustries.css';

const Industries = () => {
  return (
    <section className="IndustriesSection" id="Industries">
      <div className="contentHeader">
        <div className="container">
          <div className="InduestiesHead">
            <h2 className="mdHeading">Industries We Serve</h2>
            <div className="industriesHeadTextContent">
              <p className="mainText">
                At Azhar Suhail Equipment Repairing, we service electric motors,
                pool pumps, water pumps and submersible pumps, generators and
                bar bending motors for businesses across Dubai.
              </p>

              <p className="mainText">
                From our workshop in Ras Al Khor Industrial Area, we work with
                maintenance teams, contractors and property managers to keep
                equipment running.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="col-xxl-10 col-lg-11 mx-auto">
          {INDUSTRIES.map((industry, index) => {
            const imageFirst = index % 2 === 0;
            const imageColumn = (
              <div className="col-lg-6 p-lg-0">
                <div className="IndustriesImgCol">
                  <img
                    src={industry.image}
                    alt={industry.alt}
                    className="IndestreisImage"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            );
            const textColumn = (
              <div className="col-lg-6">
                <div className="IndustriesTextCol">
                  <h3 className="mdHeading">{industry.title}</h3>
                  <ul className="industriesList">
                    {industry.points.map((point) => (
                      <li className="mainText" key={point}>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );

            return (
              <div className="IndustriesRow" id={industry.id} key={industry.id}>
                <div className={`row ${imageFirst ? 'colReverce' : ''}`}>
                  {imageFirst ? (
                    <>
                      {imageColumn}
                      {textColumn}
                    </>
                  ) : (
                    <>
                      {textColumn}
                      {imageColumn}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
