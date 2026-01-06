import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../Button/Button';
import heroImage1 from '../../assets/home images/2151468808.jpg';
import heroImage2 from '../../assets/home images/44643.jpg';

const heroSlides = [
  {
    id: 1,
    image: heroImage1,
    topText: 'BUILDING A SAFER WORKPLACE',
    mainHeading: 'SAFETY SOLUTIONS FOR SMARTER WORKPLACES',
    buttonText: 'DISCOVER MORE',
    buttonLink: '/why-savira',
  },
  {
    id: 2,
    image: heroImage2,
    topText: 'YOUR SAFETY, OUR PRIORITY',
    mainHeading: 'NEED RELIABLE INDUSTRIAL AND WAREHOUSE SAFETY SOLUTIONS?',
    buttonText: 'EXPLORE SOLUTION',
    buttonLink: '/products',
  },

];

export const Hero = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentSlideIndex(index);
  };

  const goToPrevious = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const currentSlide = heroSlides[currentSlideIndex];

  return (
    <section className="relative min-h-[800px] flex items-center justify-center bg-cover bg-center bg-no-repeat md:min-h-[700px] overflow-hidden">
      {/* Animated Background Images with Zoom Effect */}
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out ${
            index === currentSlideIndex 
              ? 'opacity-100 z-0 scale-100' 
              : 'opacity-0 z-[-1] scale-110'
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40 z-[1]"></div>
      
      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-[10] w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white text-2xl font-bold transition-all duration-300 backdrop-blur-sm hover:scale-110 md:w-10 md:h-10 md:text-xl"
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-[10] w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white text-2xl font-bold transition-all duration-300 backdrop-blur-sm hover:scale-110 md:w-10 md:h-10 md:text-xl"
        aria-label="Next slide"
      >
        ›
      </button>
      
      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-[10] flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full border-2 border-white transition-all duration-300 ${
              index === currentSlideIndex 
                ? 'bg-white scale-125' 
                : 'bg-transparent hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Slide Content */}
      <div className="relative z-[5] max-w-7xl w-full px-5 text-center">
        <div className="max-w-[900px] mx-auto">
          <p className="text-sm md:text-xs text-white/90 font-medium mb-4 tracking-[0.2em] uppercase">
            {currentSlide.topText}
          </p>
          <h1 className="text-5xl md:text-4xl sm:text-3xl font-bold text-white m-0 mb-8 leading-tight">
            {currentSlide.mainHeading}
          </h1>
          <div className="flex justify-center">
            <Link to={currentSlide.buttonLink}>
              <Button variant="outline" className="bg-[#2663EB] hover:bg-[#1d4ed8] text-white border-[#2663EB] hover:border-[#1d4ed8] font-bold px-8 py-3 text-base md:text-sm">
                {currentSlide.buttonText}
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <a
        href="https://wa.me/918484899613"
        className="fixed bottom-6 right-6 w-[60px] h-[60px] bg-[#25d366] rounded-full flex items-center justify-center text-white shadow-lg z-[999] transition-transform hover:scale-110 md:w-[50px] md:h-[50px] md:bottom-5 md:right-5"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </section>
  );
};

