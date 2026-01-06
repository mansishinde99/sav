import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navigationItems = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  {
    label: 'Product',
    path: '/products',
    children: [
      { label: 'A-SAFE Polymer Safety Barrier', path: '/products/a-safe-polymer-safety-barrier' },
      { label: 'Event Gate : Safety AI', path: '/products/event-gate-safety-ai' },
      { label: 'Mighty Line Tape', path: '/products/mighty-line-tape' },
      { label: 'Progtech Safety Lighting', path: '/products/progtech-safety-lighting' },
      { label: 'Profilgate', path: '/products/profilgate' },
      { label: 'Solan Safety System', path: '/products/solan-safety-system' },
    ],
  },
  { label: 'Blog', path: '/blog' },
  { label: 'About Us', path: '/why-savira' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact Us', path: '/contact' },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null);
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-white/90 supports-[backdrop-filter]:bg-white/70 backdrop-blur shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="relative overflow-hidden">
        <div className="flex relative">
          <div className="bg-[#2d2d2d] flex-[2] px-10 py-3 flex gap-8 items-center flex-wrap relative [clip-path:polygon(0_0,calc(100%-30px)_0,100%_100%,0_100%)] after:content-[''] after:absolute after:-right-[30px] after:top-0 after:bottom-0 after:w-0.5 after:bg-white after:skew-x-[-15deg] after:origin-top after:z-[2]">
            <a href={`mailto:Sales@savirasystek.com`} className="flex items-center gap-2 text-white no-underline text-sm">
              <i className="fas fa-envelope text-[#2563eb] text-base w-4 text-center"></i>
              <span>Sales@savirasystek.com</span>
            </a>
            <span className="flex items-center gap-2 text-white text-sm">
              <i className="fas fa-map-marker-alt text-[#2563eb] text-base w-4 text-center"></i>
              <span>Chinchwad, Pune - 411033</span>
            </span>
            <a href="tel:+917709989816" className="flex items-center gap-2 text-white no-underline text-sm">
              <i className="fas fa-phone text-[#2563eb] text-base w-4 text-center"></i>
              <span>+91 7709989816</span>
            </a>
          </div>
          <div className="w-[2px] bg-[#2563eb] flex-shrink-0 h-full"></div>
          <div className="bg-[#2563eb] flex-1 px-10 py-3 flex items-center gap-4 justify-end [clip-path:polygon(0_0,100%_0,100%_100%,28px_100%)]">
            <span className="text-[#e0e7ff] text-sm font-medium">Follow Us</span>
            <div className="flex gap-4 items-center">
              <a href="#" aria-label="Facebook" className="text-white no-underline text-lg w-6 h-6 flex items-center justify-center transition-transform hover:scale-125">
                <i className="fab fa-facebook-f text-lg"></i>
              </a>
              <a href="#" aria-label="YouTube" className="text-white no-underline text-lg w-6 h-6 flex items-center justify-center transition-transform hover:scale-125">
                <i className="fab fa-youtube text-lg"></i>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-white no-underline text-lg w-6 h-6 flex items-center justify-center transition-transform hover:scale-125">
                <i className="fab fa-linkedin-in text-lg"></i>
              </a>
              <a href="#" aria-label="Instagram" className="text-white no-underline text-lg w-6 h-6 flex items-center justify-center transition-transform hover:scale-125">
                <i className="fab fa-instagram text-lg"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-5">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center transition-transform duration-300 ease-in-out hover:scale-[1.03]"
          >
            <img
              src="/savira-systek.png"
              alt="Savira Systek"
              className="h-[50px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6">
            {navigationItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.path} className="group relative">
                    <Link
                      to={item.path}
                      className={`flex items-center gap-1 font-semibold transition-colors duration-200 text-sm ${
                        isActive(item.path)
                          ? "text-[#2563eb]"
                          : "text-gray-800 hover:text-[#2563eb]"
                      }`}
                    >
                      {item.label}
                      <i className="fas fa-chevron-down text-xs mt-0.5 transition-transform duration-200 group-hover:rotate-180"></i>
                    </Link>
                    <span
                      className={`pointer-events-none absolute -bottom-1 left-0 h-0.5 bg-[#2563eb] transition-all duration-300 ease-in-out ${
                        isActive(item.path)
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    ></span>

                    {/* Dropdown */}
                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity duration-200 absolute left-0 top-full w-[320px]">
                      {/* Invisible hover bridge */}
                      <div className="h-2 w-full"></div>
                      {/* Dropdown content */}
                      <div className="bg-white border border-gray-200 rounded-lg shadow-xl">
                        <div className="p-2 grid grid-cols-1 divide-y divide-gray-100">
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className={`flex items-center justify-between px-4 py-3 text-sm hover:bg-blue-50 transition-colors ${
                                isActive(child.path)
                                  ? "text-[#2563eb] bg-blue-50"
                                  : "text-gray-700 hover:text-[#2563eb]"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] flex-shrink-0"></span>
                                <span>{child.label}</span>
                              </span>
                              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#2563eb] opacity-0 group-hover:opacity-70"></span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative font-semibold transition-colors duration-200 text-sm ${
                    isActive(item.path)
                      ? "text-[#2563eb]"
                      : "text-gray-800 hover:text-[#2563eb]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`pointer-events-none absolute -bottom-1 left-0 h-0.5 bg-[#2563eb] transition-all duration-300 ease-in-out ${
                      isActive(item.path) ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-gray-800 hover:bg-blue-50 transition-colors duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <i className="fas fa-times text-xl"></i>
            ) : (
              <i className="fas fa-bars text-xl"></i>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200">
            <div className="max-h-[calc(100vh-5rem)] overflow-y-auto py-4">
              <div className="flex flex-col space-y-2">
                {navigationItems.map((item) => {
                  // Dropdown items for mobile
                  if (item.children) {
                    const isOpen = mobileOpenDropdown === item.path;
                    return (
                      <div key={item.path} className="flex flex-col">
                        <button
                          onClick={() => setMobileOpenDropdown(isOpen ? null : item.path)}
                          className={`flex items-center justify-between font-semibold transition-colors duration-200 px-2 py-2 text-left ${
                            isActive(item.path)
                              ? "text-[#2563eb]"
                              : "text-gray-800"
                          }`}
                        >
                          <Link
                            to={item.path}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (!isOpen) {
                                setMobileMenuOpen(false);
                              }
                            }}
                            className="flex-1"
                          >
                            {item.label}
                          </Link>
                          <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}></i>
                        </button>
                        {isOpen && (
                          <div className="pl-4 mt-2 space-y-1 border-l-2 border-blue-100">
                            {item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                className={`block px-2 py-2 text-sm transition-colors flex items-center gap-3 ${
                                  isActive(child.path)
                                    ? "text-[#2563eb] font-semibold"
                                    : "text-gray-700"
                                }`}
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] flex-shrink-0"></span>
                                <span>{child.label}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  // Regular navigation items
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`font-semibold transition-colors duration-200 px-2 py-2 ${
                        isActive(item.path)
                          ? "text-[#2563eb]"
                          : "text-gray-800 hover:text-[#2563eb]"
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

