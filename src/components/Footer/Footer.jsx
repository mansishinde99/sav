import { Link } from 'react-router-dom';
import { companyInfo, companyInfoSecondary } from '../../data/company';

export const Footer = () => {
 

  return (
    <footer className="bg-gray-900 text-gray-400 py-16">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1 - Logo and Contact Info */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center no-underline mb-4">
              <img src="/savira-systek.png" alt="footer-logo" className="max-w-[180px] h-auto" />
            </Link>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-gray-500 uppercase">Office location</span>
                <a href={`https://maps.google.com/?q=${encodeURIComponent(companyInfo.location)}`} className="text-white text-base font-semibold no-underline transition-colors hover:text-blue-400">
                  {companyInfo.location}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm text-gray-500 uppercase">send email</span>
                <a href={`mailto:${companyInfoSecondary.email}`} className="text-white text-base font-semibold no-underline transition-colors hover:text-blue-400">
                  {companyInfoSecondary.email}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm text-gray-500 uppercase">call emergency</span>
                <a href={`tel:${companyInfoSecondary.phone.replace(/\s/g, '')}`} className="text-white text-base font-semibold no-underline transition-colors hover:text-blue-400">
                  {companyInfoSecondary.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - About Company */}
          <div className="flex flex-col gap-5">
            <h3 className="text-lg text-white m-0 mb-2 font-semibold relative pb-2">
              About Company
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500"></span>
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed m-0 mb-4">
              Your Partner in Industrial and Warehouse safety Solutions as well as Industry 4.0 Solutions
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Facebook" className="text-gray-400 no-underline text-xl transition-all flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-500 hover:text-white hover:scale-110">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" aria-label="YouTube" className="text-gray-400 no-underline text-xl transition-all flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 hover:bg-red-500 hover:text-white hover:scale-110">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 no-underline text-xl transition-all flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 hover:text-white hover:scale-110">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" aria-label="Instagram" className="text-gray-400 no-underline text-xl transition-all flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 hover:bg-pink-500 hover:text-white hover:scale-110">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Column 3 - Quick Links */}
          <div className="flex flex-col gap-5">
            <h3 className="text-lg text-white m-0 mb-2 font-semibold relative pb-2">
              Quick Link
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500"></span>
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              <li>
                <Link to="/why-savira" className="text-gray-400 no-underline transition-colors hover:text-blue-400">About Us</Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 no-underline transition-colors hover:text-blue-400">Blogs & News</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 no-underline transition-colors hover:text-blue-400">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Our Services */}
          <div className="flex flex-col gap-5">
            <h3 className="text-lg text-white m-0 mb-2 font-semibold relative pb-2">
              Our Services
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-500"></span>
            </h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-3">
              <li>
                <Link to="/products/a-safe-polymer-safety-barrier" className="text-gray-400 no-underline transition-colors hover:text-blue-400">A-SAFE Polymer Safety Barriers</Link>
              </li>
              <li>
                <Link to="/products/event-gate-safety-ai" className="text-gray-400 no-underline transition-colors hover:text-blue-400">Event Gates: Safety AI</Link>
              </li>
              <li>
                <Link to="/products/gorbel-smart-lifting" className="text-gray-400 no-underline transition-colors hover:text-blue-400">Gorbel Smart Lifting</Link>
              </li>
              <li>
                <Link to="/products/grue-treuil-crane-hoist" className="text-gray-400 no-underline transition-colors hover:text-blue-400">Grues Treuil</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="m-0 text-gray-500 text-sm">&copy; {new Date().getFullYear()} Savira Systek. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

