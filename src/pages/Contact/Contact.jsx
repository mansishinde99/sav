import { ContactForm } from '../../components/ContactForm/ContactForm';
import contactImg from '../../assets/home images/contact-img-men.png';

export const Contact = () => {
  return (
    <main className="min-h-screen pt-20" style={{ backgroundColor: '#000000' }}>
      <section className="py-20" style={{ backgroundColor: '#000000' }}>
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Section - Contact Form */}
            <div className="order-1 lg:order-1">
              <ContactForm />
            </div>
            
            {/* Right Section - Information */}
            <div className="order-2 lg:order-2">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const ContactInfo = () => {
  return (
    <div className="bg-gray-900 p-8 md:p-12 relative min-h-[600px] flex flex-col">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)'
      }}></div>
      
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Talk to Us Label */}
        <div className="section-title m-0 mb-4">
          <h6 className="text-gray-400 text-sm">
            <i className="fa-sharp fa-solid fa-hammer me-2"></i>talk to us
          </h6>
        </div>
        
        {/* Main Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
          Advanced Safety Solutions for Industrial and Warehousing Needs
        </h2>
        
        {/* Services List */}
        <p className="text-white text-sm md:text-base mb-8 leading-relaxed">
          EOT Cranes | Conveyors | Industrial and Warehouse Solutions | Robotics and Automation Solutions | Advanced Floorings | Airport and Cold Storage Safety Solutions
        </p>
        
        {/* Call Emergency Section */}
        <div className="mt-auto">
          <div className="elementor-icon-box-wrapper flex items-start gap-4">
            <div className="elementor-icon-box-icon">
              <a href="tel:+918484899613" className="elementor-icon w-12 h-12 rounded-full bg-white flex items-center justify-center" aria-label="call emergency">
                <i className="fas fa-phone-alt text-red-500"></i>
              </a>
            </div>
            <div className="elementor-icon-box-content">
              <h3 className="elementor-icon-box-title mb-2">
                <a href="tel:+918484899613" className="text-gray-400 text-sm uppercase no-underline hover:text-white transition-colors">
                  call emergency
                </a>
              </h3>
              <p className="elementor-icon-box-description text-white text-xl md:text-2xl font-semibold m-0">
                +91 84848 99613
              </p>
            </div>
          </div>
        </div>
        
        {/* Contact Image */}
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80">
          <img
            src={contactImg}
            alt="Contact"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

