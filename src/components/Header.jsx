import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// isMorePagesActive for desktop and mobile dropdown
const MORE_PAGES = [
  "/department-details",
  "/service-details",
  "/appointment",
  "/testimonials",
  "/faq",
  "/gallery",
  "/terms",
  "/privacy",
  "/404",
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({});
  const { pathname } = useLocation();

  const isActive = (path) => pathname === path;
  const isMorePagesActive = MORE_PAGES.includes(pathname);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger navbar sticky styling after scrolling 1px
      setIsScrolled(window.scrollY > 1);

      // hide topbar after scrolling 100px
      document.body.classList.toggle("scrolled", window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    // Clean up
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.classList.remove("scrolled");
    };
  }, []);

  // mobile menu toggle handle
  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", isMobileNavOpen);

    return () => document.body.classList.remove("mobile-nav-active");
  }, [isMobileNavOpen]);

  // mobile menu toggle dropdown handle
  const toggleDropdown = (event, dropdown) => {
    if (window.innerWidth >= 1200) return;

    event.preventDefault();
    setOpenDropdowns((previous) => ({
      ...previous,
      [dropdown]: !previous[dropdown],
    }));
  };

  return (
    <>
      <header
        id="header"
        className={`header fixed-top ${isScrolled ? "bg-white" : ""}`}
      >
        {/* #css:225>.scrolled */}
        <div className="topbar d-flex align-items-center dark-background">
          <div className="container d-flex justify-content-center justify-content-md-between">
            <div className="contact-info d-flex align-items-center">
              <i className="bi bi-envelope d-flex align-items-center">
                <Link to="mailto:contact@example.com">contact@example.com</Link>
              </i>
              <i className="bi bi-phone d-flex align-items-center ms-4">
                <span>+1 5589 55488 55</span>
              </i>
            </div>
            <div className="social-links d-none d-md-flex align-items-center">
              <Link to="#!" className="twitter">
                <i className="bi bi-twitter-x" />
              </Link>
              <Link to="#!" className="facebook">
                <i className="bi bi-facebook" />
              </Link>
              <Link to="#!" className="instagram">
                <i className="bi bi-instagram" />
              </Link>
              <Link to="#!" className="linkedin">
                <i className="bi bi-linkedin" />
              </Link>
            </div>
          </div>
        </div>
        {/* End Top Bar */}

        <div className="branding d-flex align-items-cente">
          <div className="container position-relative d-flex align-items-center justify-content-between">
            <Link to="/" className="logo d-flex align-items-center">
              {/* Uncomment the line below if you also wish to use an image logo */}
              {/* <img src="assets/img/logo.webp" alt=""> */}
              <h1 className="sitename">Clinic</h1>
            </Link>

            <nav id="navmenu" className="navmenu">
              <ul>
                <li>
                  <Link to="/" className={isActive("/") ? "active" : ""}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className={isActive("/about") ? "active" : ""}
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/departments"
                    className={isActive("/departments") ? "active" : ""}
                  >
                    Departments
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className={isActive("/services") ? "active" : ""}
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/doctors"
                    className={isActive("/doctors") ? "active" : ""}
                  >
                    Doctors
                  </Link>
                </li>

                <li className="dropdown">
                  <Link
                    to="#"
                    className={
                      isMorePagesActive || openDropdowns.morePages
                        ? "active"
                        : ""
                    }
                    aria-expanded={Boolean(openDropdowns.morePages)}
                    aria-controls="more-pages-menu"
                    onClick={(event) => toggleDropdown(event, "morePages")}
                  >
                    <span>More Pages</span>{" "}
                    <i className="bi bi-chevron-down toggle-dropdown" />
                  </Link>
                  <ul
                    id="more-pages-menu"
                    className={openDropdowns.morePages ? "dropdown-active" : ""}
                  >
                    <li>
                      <Link
                        to="/department-details"
                        className={
                          isActive("/department-details") ? "active" : ""
                        }
                      >
                        Department Details
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/service-details"
                        className={isActive("/service-details") ? "active" : ""}
                      >
                        Service Details
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/appointment"
                        className={isActive("/appointment") ? "active" : ""}
                      >
                        Appointment
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/testimonials"
                        className={isActive("/testimonials") ? "active" : ""}
                      >
                        Testimonials
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/faq"
                        className={isActive("/faq") ? "active" : ""}
                      >
                        Frequently Asked Questions
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/gallery"
                        className={isActive("/gallery") ? "active" : ""}
                      >
                        Gallery
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/terms"
                        className={isActive("/terms") ? "active" : ""}
                      >
                        Terms
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/privacy"
                        className={isActive("/privacy") ? "active" : ""}
                      >
                        Privacy
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/404"
                        className={isActive("/404") ? "active" : ""}
                      >
                        404
                      </Link>
                    </li>
                  </ul>
                </li>

                <li className="dropdown">
                  <a
                    href="#"
                    className={openDropdowns.dropdown ? "active" : ""}
                    aria-expanded={Boolean(openDropdowns.dropdown)}
                    aria-controls="dropdown-menu"
                    onClick={(event) => toggleDropdown(event, "dropdown")}
                  >
                    <span>Dropdown</span>{" "}
                    <i className="bi bi-chevron-down toggle-dropdown" />
                  </a>
                  <ul
                    id="dropdown-menu"
                    className={openDropdowns.dropdown ? "dropdown-active" : ""}
                  >
                    <li>
                      <a href="#">Dropdown 1</a>
                    </li>
                    <li className="dropdown">
                      <a
                        href="#"
                        className={openDropdowns.deepDropdown ? "active" : ""}
                        aria-expanded={Boolean(openDropdowns.deepDropdown)}
                        aria-controls="deep-dropdown-menu"
                        onClick={(event) =>
                          toggleDropdown(event, "deepDropdown")
                        }
                      >
                        <span>Deep Dropdown</span>{" "}
                        <i className="bi bi-chevron-down toggle-dropdown" />
                      </a>
                      <ul
                        id="deep-dropdown-menu"
                        className={
                          openDropdowns.deepDropdown ? "dropdown-active" : ""
                        }
                      >
                        <li>
                          <a href="#">Deep Dropdown 1</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 2</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 3</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 4</a>
                        </li>
                        <li>
                          <a href="#">Deep Dropdown 5</a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="#">Dropdown 2</a>
                    </li>
                    <li>
                      <a href="#">Dropdown 3</a>
                    </li>
                    <li>
                      <a href="#">Dropdown 4</a>
                    </li>
                  </ul>
                </li>

                <li>
                  <Link
                    to="/contact"
                    className={isActive("/contact") ? "active" : ""}
                  >
                    Contact
                  </Link>
                </li>
              </ul>

              {/* mobile menu */}
              <i
                className={`mobile-nav-toggle d-xl-none bi ${isMobileNavOpen ? "bi-x" : "bi-list"}`}
                role="button"
                tabIndex={0}
                aria-label={
                  isMobileNavOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={isMobileNavOpen}
                onClick={() => setIsMobileNavOpen((isOpen) => !isOpen)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setIsMobileNavOpen((isOpen) => !isOpen);
                  }
                }}
              />
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
