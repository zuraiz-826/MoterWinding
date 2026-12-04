import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '../../lib/analytics';

/**
 * Sends one page_view per client-side navigation when analytics is enabled.
 * gtag is configured with send_page_view: false to avoid duplicates.
 */
export default function RouteAnalytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return null;
}
