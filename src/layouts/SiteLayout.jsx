import { Outlet } from 'react-router-dom';
import Topbar from '../components/topBar/Topbar';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/Footer/Footer';
import BackToTop from '../components/BackToTop/BackToTop';

const SiteLayout = () => {
  return (
    <>
      <a className="skipLink" href="#main-content">
        Skip to content
      </a>
      <Topbar />
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
};

export default SiteLayout;
