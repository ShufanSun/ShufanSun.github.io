import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, logoDark, menu, close } from "../assets";
import ThemeToggle, { useIsDark } from "./ThemeToggle";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = useIsDark();
  const location = useLocation();

  // Set active nav item based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const currentLink = navLinks.find(link => link.path === currentPath);
    if (currentLink) {
      setActive(currentLink.title);
    }
  }, [location]);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleNavClick = (navTitle) => {
    setActive(navTitle);
    setToggle(false);
  };

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 ${
        isDark ? "bg-primary" : "bg-white/95 backdrop-blur-sm border-b border-black/10"
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => handleNavClick("")}
        >
          <img src={logo} alt='Shufan Sun' className='h-8 w-auto object-contain dark:hidden' />
          <img src={logoDark} alt='' aria-hidden='true' className='h-8 w-auto object-contain hidden dark:block' />
          <p className='text-black dark:text-white text-[18px] font-serif font-bold cursor-pointer flex'>
            Shufan Sun &nbsp;
          </p>
        </Link>

        {/* Desktop Navigation */}
        <ul className='list-none hidden sm:flex flex-row gap-10 items-center'>
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.title
                  ? "text-black dark:text-white"
                  : "text-black/50 dark:text-secondary"
              } hover:text-black dark:hover:text-white text-[18px] font-medium cursor-pointer`}
            >
              <Link 
                to={nav.path}
                onClick={() => handleNavClick(nav.title)}
                className="font-serif"
              >
                {nav.title}
              </Link>
            </li>
          ))}
          <li className='flex items-center'>
            <ThemeToggle />
          </li>
        </ul>

        {/* Mobile Navigation */}
        <div className='sm:hidden flex flex-1 justify-end items-center gap-3'>
          <ThemeToggle />
          <img
            src={toggle ? close : menu}
            alt='menu'
            className='w-[28px] h-[28px] object-contain'
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } ${
              isDark ? "black-gradient" : "bg-white border border-black/10 shadow-lg"
            } p-6 absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className='list-none flex justify-end items-start flex-1 flex-col gap-4'>
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-medium cursor-pointer text-[16px] ${
                    active === nav.title
                      ? "text-black dark:text-white"
                      : "text-black/50 dark:text-secondary"
                  }`}
                >
                  <Link 
                    to={nav.path}
                    onClick={() => handleNavClick(nav.title)}
                    className="font-serif"
                  >
                    {nav.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;