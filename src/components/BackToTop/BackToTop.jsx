import { useEffect, useState } from 'react';
import { MdOutlineKeyboardArrowUp } from 'react-icons/md';
import './backtotop.css';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight / 3);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`backToTopBtn ${visible ? 'visible' : ''}`}
      aria-label="Back to top"
    >
      <MdOutlineKeyboardArrowUp className="topArrow" aria-hidden="true" />
    </button>
  );
};

export default BackToTop;
