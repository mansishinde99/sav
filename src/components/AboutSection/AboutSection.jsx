import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../Container/Container';

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <div ref={counterRef} className="elementor-counter">
      <div className="elementor-counter-title text-white text-xs font-semibold mb-2 uppercase tracking-wider">Years experiences</div>
      <div className="elementor-counter-number-wrapper flex items-baseline justify-center gap-1">
        <span className="elementor-counter-number-prefix"></span>
        <span className="elementor-counter-number text-6xl font-bold text-white">{count}</span>
        <span className="elementor-counter-number-suffix text-6xl font-bold text-white">+</span>
      </div>
    </div>
  );
};

export const AboutSection = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden animate-fadeIn">
      <Container maxWidth="xl">
        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* Left Side - Images with Counter */}
          <div className="relative w-full lg:w-1/2 hidden lg:block">
            <div className="relative h-[650px]">
              {/* Top Image - Workers with tablet */}
              <div className="absolute top-0 left-0 z-[2] w-[400px]">
                <img
                  src="https://savirasystek.com/wp-content/uploads/2024/08/Vector-13.png"
                  alt=""
                  className="w-full h-auto max-w-[650px] object-contain"
                  loading="lazy"
                />
              </div>

              {/* Counter - Yellow Box overlapping both images */}
              <div className="absolute top-[180px] right-[6px] z-[10] bg-[#2663EB] p-6 rounded-lg shadow-lg min-w-[180px] text-white">
                <Counter end={20} duration={2000} />
              </div>

              {/* Bottom Image - Warehouse/Forklift */}
              <div className="absolute bottom-[50px] left-[285px] z-[3] w-[330px]">
                <img
                  src="https://savirasystek.com/wp-content/uploads/2024/12/Untitled-design-34-1.png"
                  alt=""
                  className="w-full h-auto max-w-[380px] object-contain"
                  loading="lazy"
                />
              </div>

              {/* Blue Dots Pattern - Bottom Left, extending beyond images */}
              <div className="absolute bottom-15 left-50 z-[1] w-50 h-32 opacity-70">
                <svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="8" cy="8" r="2.5" fill="#2563eb"/>
                  <circle cx="24" cy="8" r="2.5" fill="#2563eb"/>
                  <circle cx="40" cy="8" r="2.5" fill="#2563eb"/>
                  <circle cx="56" cy="8" r="2.5" fill="#2563eb"/>
                  <circle cx="72" cy="8" r="2.5" fill="#2563eb"/>
                  <circle cx="88" cy="8" r="2.5" fill="#2563eb"/>
                  <circle cx="104" cy="8" r="2.5" fill="#2563eb"/>
                  <circle cx="120" cy="8" r="2.5" fill="#2563eb"/>
                  <circle cx="8" cy="24" r="2.5" fill="#2563eb"/>
                  <circle cx="24" cy="24" r="2.5" fill="#2563eb"/>
                  <circle cx="40" cy="24" r="2.5" fill="#2563eb"/>
                  <circle cx="56" cy="24" r="2.5" fill="#2563eb"/>
                  <circle cx="72" cy="24" r="2.5" fill="#2563eb"/>
                  <circle cx="88" cy="24" r="2.5" fill="#2563eb"/>
                  <circle cx="104" cy="24" r="2.5" fill="#2563eb"/>
                  <circle cx="120" cy="24" r="2.5" fill="#2563eb"/>
                  <circle cx="8" cy="40" r="2.5" fill="#2563eb"/>
                  <circle cx="24" cy="40" r="2.5" fill="#2563eb"/>
                  <circle cx="40" cy="40" r="2.5" fill="#2563eb"/>
                  <circle cx="56" cy="40" r="2.5" fill="#2563eb"/>
                  <circle cx="72" cy="40" r="2.5" fill="#2563eb"/>
                  <circle cx="88" cy="40" r="2.5" fill="#2563eb"/>
                  <circle cx="104" cy="40" r="2.5" fill="#2563eb"/>
                  <circle cx="120" cy="40" r="2.5" fill="#2563eb"/>
                  <circle cx="8" cy="56" r="2.5" fill="#2563eb"/>
                  <circle cx="24" cy="56" r="2.5" fill="#2563eb"/>
                  <circle cx="40" cy="56" r="2.5" fill="#2563eb"/>
                  <circle cx="56" cy="56" r="2.5" fill="#2563eb"/>
                  <circle cx="72" cy="56" r="2.5" fill="#2563eb"/>
                  <circle cx="88" cy="56" r="2.5" fill="#2563eb"/>
                  <circle cx="104" cy="56" r="2.5" fill="#2563eb"/>
                  <circle cx="120" cy="56" r="2.5" fill="#2563eb"/>
                  <circle cx="8" cy="72" r="2.5" fill="#2563eb"/>
                  <circle cx="24" cy="72" r="2.5" fill="#2563eb"/>
                  <circle cx="40" cy="72" r="2.5" fill="#2563eb"/>
                  <circle cx="56" cy="72" r="2.5" fill="#2563eb"/>
                  <circle cx="72" cy="72" r="2.5" fill="#2563eb"/>
                  <circle cx="88" cy="72" r="2.5" fill="#2563eb"/>
                  <circle cx="104" cy="72" r="2.5" fill="#2563eb"/>
                  <circle cx="120" cy="72" r="2.5" fill="#2563eb"/>
                  <circle cx="8" cy="88" r="2.5" fill="#2563eb"/>
                  <circle cx="24" cy="88" r="2.5" fill="#2563eb"/>
                  <circle cx="40" cy="88" r="2.5" fill="#2563eb"/>
                  <circle cx="56" cy="88" r="2.5" fill="#2563eb"/>
                  <circle cx="72" cy="88" r="2.5" fill="#2563eb"/>
                  <circle cx="88" cy="88" r="2.5" fill="#2563eb"/>
                  <circle cx="104" cy="88" r="2.5" fill="#2563eb"/>
                  <circle cx="120" cy="88" r="2.5" fill="#2563eb"/>
                  <circle cx="8" cy="104" r="2.5" fill="#2563eb"/>
                  <circle cx="24" cy="104" r="2.5" fill="#2563eb"/>
                  <circle cx="40" cy="104" r="2.5" fill="#2563eb"/>
                  <circle cx="56" cy="104" r="2.5" fill="#2563eb"/>
                  <circle cx="72" cy="104" r="2.5" fill="#2563eb"/>
                  <circle cx="88" cy="104" r="2.5" fill="#2563eb"/>
                  <circle cx="104" cy="104" r="2.5" fill="#2563eb"/>
                  <circle cx="120" cy="104" r="2.5" fill="#2563eb"/>
                  <circle cx="8" cy="120" r="2.5" fill="#2563eb"/>
                  <circle cx="24" cy="120" r="2.5" fill="#2563eb"/>
                  <circle cx="40" cy="120" r="2.5" fill="#2563eb"/>
                  <circle cx="56" cy="120" r="2.5" fill="#2563eb"/>
                  <circle cx="72" cy="120" r="2.5" fill="#2563eb"/>
                  <circle cx="88" cy="120" r="2.5" fill="#2563eb"/>
                  <circle cx="104" cy="120" r="2.5" fill="#2563eb"/>
                  <circle cx="120" cy="120" r="2.5" fill="#2563eb"/>
                </svg>
              </div>

             
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold text-[#2663EB] mb-4">About Savira Systek</h2>
            <h3 className="text-4xl font-bold text-black mb-6">Innovating Solutions, Elevating Standards</h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Welcome to Savira Systek, where excellence is not just a standard but a way of life. We are dedicated to providing top-notch services and solutions with a clear focus on safety, quality, and reliability. Our mission is to harness the transformative power of technology to help our clients reach their full potential.
            </p>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {/* Dynamic Team */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 bg-blue-100 p-3 rounded">
                  <img
                    src="https://savirasystek.com/wp-content/uploads/2024/12/group-dynamics.png"
                    alt="Dynamic Team"
                    className="w-16 h-16 object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h5 className="text-xl font-bold text-black mb-2 uppercase">Dynamic Team</h5>
                  <p className="text-gray-600">
                    At Savira Systek, our dynamic team is the cornerstone of our success.
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 my-6"></div>

              {/* Pioneers in Safety */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 bg-blue-100 p-3 rounded">
                  <img
                    src="https://savirasystek.com/wp-content/uploads/2024/12/shield.png"
                    alt="Pioneers in Safety"
                    className="w-16 h-16 object-contain"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h5 className="text-xl font-bold text-black mb-2 uppercase">Pioneers in Safety</h5>
                  <p className="text-gray-600">
                    Savira Systek stands as a pioneer in safety, offering innovative solutions that redefine industry standards.
                  </p>
                </div>
              </div>
            </div>

            {/* Explore More Button */}
            <Link
              to="/why-savira"
              className="inline-flex items-center gap-2 bg-[#2663EB] text-white px-8 py-4 rounded-md font-bold transition-all duration-300 hover:bg-[#ffb300] hover:shadow-lg uppercase"
            >
              Explore More <i className="fa-regular fa-arrow-right"></i>
            </Link>
          </div>
        </div>

        {/* Mobile Counter */}
        <div className="lg:hidden mt-8 text-center">
          <div className="bg-[#ffc107] p-6 rounded-lg shadow-lg inline-block">
            <Counter end={20} duration={2000} />
          </div>
        </div>
      </Container>
    </section>
  );
};
