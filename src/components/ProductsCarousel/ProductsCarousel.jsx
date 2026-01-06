import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import { Button } from '../Button/Button';

export const ProductsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  return (
    <section className="py-20 bg-gray-100 text-gray-800 md:py-15">
      <div className="max-w-7xl mx-auto px-5">
        <div className="relative flex items-center gap-5 md:flex-col">
          <button
            className="bg-blue-500/10 border-none text-[#2563eb] text-5xl w-15 h-15 rounded-full cursor-pointer transition-all flex items-center justify-center flex-shrink-0 hover:bg-blue-500/20 md:absolute md:top-1/2 md:-translate-y-1/2 md:z-10 md:left-2.5 md:first:left-2.5 md:last:right-2.5"
            onClick={goToPrevious}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <div className="flex-1 relative min-h-[400px] overflow-hidden">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`absolute top-0 left-0 w-full transition-all duration-500 ease-in-out ${
                  index === currentIndex
                    ? 'opacity-100 translate-x-0 relative'
                    : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="p-10 text-center md:p-5">
                  <span className="block text-7xl font-black text-blue-500/10 mb-5 md:text-5xl">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-4xl font-bold m-0 mb-5 md:text-2xl">
                    <Link to={`/products/${product.slug}`} className="text-gray-800 no-underline transition-colors hover:text-[#2563eb]">
                      {product.name}
                    </Link>
                  </h2>
                  <p className="text-lg text-gray-600 m-0 mb-8 max-w-[600px] mx-auto md:text-base">
                    {product.description}
                  </p>
                  <Link to={`/products/${product.slug}`}>
                    <Button variant="outline">Explore More</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <button
            className="bg-blue-500/10 border-none text-[#2563eb] text-5xl w-15 h-15 rounded-full cursor-pointer transition-all flex items-center justify-center flex-shrink-0 hover:bg-blue-500/20 md:absolute md:top-1/2 md:-translate-y-1/2 md:z-10 md:right-2.5"
            onClick={goToNext}
            aria-label="Next slide"
          >
            ›
          </button>
        </div>
        <div className="flex justify-center gap-3 mt-10">
          {products.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full border-none cursor-pointer transition-all ${
                index === currentIndex
                  ? 'bg-[#2563eb] scale-125'
                  : 'bg-blue-500/30'
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

