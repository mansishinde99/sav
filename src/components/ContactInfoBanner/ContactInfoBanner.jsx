export const ContactInfoBanner = () => {
  return (
    <section className="py-0" style={{ backgroundColor: '#000000' }}>
      <div className="max-w-7xl mx-auto px-5">
        <div className="contact-info-area bg-white rounded-3xl shadow-lg p-8 md:p-12" style={{ paddingTop: '60px', paddingBottom: '60px', borderRadius: '30px' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Left Column - Logo and Office Location */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <a href="/" className="logo-img flex items-center gap-2">
                <img 
                  src="/savira-systek-fav.png" 
                  alt="Savira Systek Logo" 
                  className="w-10 h-10 object-contain"
                />
                <span className="text-xl font-bold text-gray-900 text-nowrap">Savira Systek</span>
              </a>
              <div className="flex items-center gap-3">
                <i className="fas fa-map-marker-alt text-blue-500 text-2xl"></i>
                <div>
                  <p className="text-sm text-gray-600 m-0">Office Location</p>
                  <p className="text-base font-bold text-gray-900 m-0 text-nowrap">Pune, Maharashtra</p>
                </div>
              </div>
            </div>

            {/* Middle Column - Send Email */}
            <div className="flex items-center gap-3">
              <i className="fas fa-envelope text-blue-500 text-2xl"></i>
              <div>
                <p className="text-sm text-gray-600 m-0">Send Email</p>
                <a href="mailto:Sales@savirasystek.com" className="text-base font-bold text-gray-900 hover:text-blue-500 transition-colors no-underline">
                  Sales@savirasystek.com
                </a>
              </div>
            </div>

            {/* Right Column - Call Emergency */}
            <div className="flex items-center gap-3">
              <i className="fas fa-phone text-blue-500 text-2xl"></i>
              <div>
                <p className="text-sm text-gray-600 m-0">Call Emergency</p>
                <a href="tel:+917709989816" className="text-base font-bold text-gray-900 hover:text-blue-500 transition-colors no-underline">
                  +91 7709989816
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

