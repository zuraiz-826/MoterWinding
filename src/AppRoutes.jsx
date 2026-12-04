import { Route, Routes } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout';
import RouteAnalytics from './components/Analytics/RouteAnalytics';
import ServicePage from './components/ServicePage/ServicePage';
import Home from './pages/Home';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import { SERVICES } from './config/routes';

const AppRoutes = () => {
  return (
    <>
      <RouteAnalytics />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          {SERVICES.map((service) => (
            <Route
              key={service.slug}
              path={service.path.replace(/^\//, '')}
              element={<ServicePage service={service} />}
            />
          ))}
          <Route path="contact-us" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
};

export default AppRoutes;
