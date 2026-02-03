import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMenuAlt3, HiOutlineX, HiOutlineChevronDown, HiOutlineArrowRight } from "react-icons/hi";
import LinkButton from "../button/LinkButton";

const Header = ({ scrollY = 0, settings, isLoading }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const getStoredLogo = () => {
    try {
      const encodedData = localStorage.getItem("assest");
      if (encodedData) {
        const decodedData = JSON.parse(atob(encodedData));
        return decodedData.logo;
      }
    } catch (e) {
      console.error("Decoding error", e);
    }
    return null;
  };
  const logoSrc = settings?.data?.logo || getStoredLogo();
  console.log(logoSrc)
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/pages/about-us" },
    { name: "Service", path: "/services" },
    { name: "Blog", path: "/blogs" },
    { name: "Doctors", path: "/doctors" },
    { name: "contact us", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? "bg-white shadow-md py-3" : "bg-white py-5"
          }`}
      >
        <div className="w-full px-5 lg:px-15">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-3 ">
              {isLoading ? (
                <div className="h-7 lg:h-11 w-32 bg-slate-200 animate-pulse rounded-md"></div>
              ) : (
                <img
                  src={logoSrc}
                  alt="Logo"
                  className="h-7 lg:h-11 w-auto object-contain"
                />
              )}
            </Link>

            {/* Desktop Navigation Skeleton / Menu */}
            <nav className="hidden lg:flex items-center space-x-10">
              {isLoading
                ? [1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="h-4 w-16 bg-slate-200 animate-pulse rounded"
                  ></div>
                ))
                : navLinks.map((link) => (
                  <div key={link.name} className="relative group">
                    {link.isDropdown ? (
                      <div className="flex items-center gap-1 cursor-pointer text-[15px] font-bold text-slate-800 group-hover:text-primary-600 transition-all py-2">
                        {link.name} <HiOutlineChevronDown size={14} />
                        <div className="absolute top-full left-0 mt-0 w-52 bg-white shadow-xl rounded-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-3 overflow-hidden">
                          {link.subItems?.map((page) => (
                            <NavLink
                              key={page.key || page.slug}
                              to={`/pages/${page.key || page.slug}`}
                              className="block px-5 py-2.5 text-[14px] text-slate-600 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                            >
                              {page.title}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <NavLink
                        to={link.path}
                        className={({ isActive }) =>
                          `text-[15px] capitalize font-bold transition-all hover:text-primary-600 ${isActive ? "text-primary-600" : "text-slate-800"
                          }`
                        }
                      >
                        {link.name}
                      </NavLink>
                    )}
                  </div>
                ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3 lg:gap-6">
              {isLoading ? (
                /* Loader for both mobile and desktop button areas */
                <div className="flex items-center gap-3">
                  <div className="h-10 w-40 bg-slate-200 animate-pulse rounded-full hidden lg:block"></div>
                  <div className="h-10 w-10 bg-slate-200 animate-pulse rounded-lg lg:hidden"></div>
                </div>
              ) : (
                <>
                  <div className="hidden lg:block">
                    <LinkButton text="Book Appoinment now" link="/appointment" />
                  </div>

                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="lg:hidden w-10 h-10 flex items-center justify-center bg-secondary-900 text-white rounded-lg transition-transform active:scale-90 shadow-lg shadow-secondary-900/20"
                  >
                    {mobileMenuOpen ? <HiOutlineX size={24} /> : <HiMenuAlt3 size={24} />}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`absolute top-full left-0 right-0 bg-secondary-900 overflow-y-auto transition-all duration-500 ease-in-out lg:hidden ${mobileMenuOpen
            ? "max-h-[80vh] opacity-100 visible shadow-2xl"
            : "max-h-0 opacity-0 invisible"
            }`}
        >
          <nav className="flex flex-col p-6 space-y-2">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.isDropdown ? (
                  <div className="py-3 border-b border-white/10">
                    <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-2">
                      {link.name}
                    </p>
                    <div className="flex flex-col space-y-2 pl-4">
                      {link.subItems?.map((page) => (
                        <Link
                          key={page.key || page.slug}
                          to={`/pages/${page.key || page.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-white/80 py-2 text-md hover:text-primary-400 transition-colors font-medium"
                        >
                          {page.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <NavLink
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `text-lg font-bold py-4 border-b border-white/5 transition-colors block ${isActive ? "text-primary-400" : "text-white/90 hover:text-white"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                )}
              </div>
            ))}
            <Link
              to="/appointment"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-6 flex items-center justify-center gap-3 bg-white text-secondary-900 py-4 rounded-2xl font-black text-sm uppercase tracking-tight hover:bg-primary-50 transition-colors"
            >
              Book Appoinment now <HiOutlineArrowRight size={18} />
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;