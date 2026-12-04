import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa6';
import { MdArrowDropDown } from 'react-icons/md';
import { business } from '../../config/business';
import { INDUSTRIES } from '../../data/industries';
import './navbar.css';

const Navbar = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setNavOpen(false);
    setIndustriesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!industriesOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setIndustriesOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIndustriesOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [industriesOpen]);

  const closeMenus = () => {
    setNavOpen(false);
    setIndustriesOpen(false);
  };

  const handleDropdownBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIndustriesOpen(false);
    }
  };

  const focusFirstItem = () => {
    requestAnimationFrame(() => {
      dropdownRef.current
        ?.querySelector('.dropdown-item')
        ?.focus();
    });
  };

  return (
    <nav className="navbar navbar-expand-xl customNavbar">
      <div className="container-xl">
        <Link className="navbar-brand" to="/" onClick={closeMenus}>
          <span className="brandName"> Azhar Suhail </span> Equipment Repairing
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={navOpen}
          aria-label="Toggle navigation"
          onClick={() => setNavOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse ${navOpen ? 'show' : ''}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={closeMenus}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/#services"
                onClick={closeMenus}
              >
                Services
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/#about" onClick={closeMenus}>
                About
              </Link>
            </li>
            <li
              className="nav-item dropdown"
              ref={dropdownRef}
              onBlur={handleDropdownBlur}
            >
              <button
                type="button"
                id="industries-trigger"
                ref={triggerRef}
                className="nav-link dropdown-toggle industriesToggle"
                aria-expanded={industriesOpen}
                aria-controls="industries-menu"
                aria-haspopup="true"
                onClick={() => setIndustriesOpen((open) => !open)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault();
                    setIndustriesOpen(true);
                    focusFirstItem();
                  }
                }}
              >
                Industries
                <MdArrowDropDown
                  className="dropArrowDown ms-2"
                  aria-hidden="true"
                />
              </button>
              <ul
                className={`dropdown-menu ${industriesOpen ? 'show' : ''}`}
                id="industries-menu"
                aria-labelledby="industries-trigger"
              >
                <li>
                  <Link
                    className="dropdown-item"
                    to="/#Industries"
                    onClick={closeMenus}
                  >
                    Industries overview
                  </Link>
                </li>
                {INDUSTRIES.map((industry) => (
                  <li key={industry.id}>
                    <Link
                      className="dropdown-item"
                      to={`/#${industry.id}`}
                      onClick={closeMenus}
                    >
                      {industry.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact-us" onClick={closeMenus}>
                Get in touch
              </Link>
            </li>
          </ul>
          <a
            href={business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mainBtn ms-1"
          >
            <FaWhatsapp className="whatsappIcon" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
