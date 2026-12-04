import PageMeta from '../components/Seo/PageMeta';
import Herosection from '../components/HeroSection/Herosection';
import AboutUs from '../components/AboutUs/AboutUs';
import EquipmentRepairing from '../components/EquipmentRepairing/EquipmentRepairing';
import CountSection from '../components/CountSection/CountSection';
import Services from '../components/Services/Services';
import Industries from '../components/Industries/Industries';
import ChooseUs from '../components/ChooseUs/ChooseUs';
import Location from '../components/Location/Location';
import { HOME_META } from '../config/routes';

const Home = () => {
  return (
    <>
      <PageMeta
        title={HOME_META.title}
        description={HOME_META.description}
        path={HOME_META.path}
      />
      <Herosection />
      <AboutUs />
      <EquipmentRepairing />
      <CountSection />
      <Services />
      <Industries />
      <ChooseUs />
      <Location />
    </>
  );
};

export default Home;
