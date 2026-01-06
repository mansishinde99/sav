import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import { Container } from '../Container/Container';
import cardIcon from '../../assets/home images/cardIcon.png';
import backgroundImage from '../../assets/home images/2623_2623_iFlexDoubleTraffic_LinkedIn_Header.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export const ProductsGrid = () => {
  return (
    <section 
      className="py-20 bg-black relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 100%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.6) 85%, rgba(0,0,0,1) 100%)',
        }}
      ></div>
      <Container className="relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16 relative">
          <div className="flex items-center justify-center gap-4 mb-4">
            <i className="fas fa-arrow-left text-[#2563eb] text-lg"></i>
            <h6 className="text-sm font-semibold text-[#2563eb] uppercase tracking-wider">
              Our Product
            </h6>
            <i className="fas fa-arrow-right text-[#2563eb] text-lg"></i>
          </div>
          <h2 className="text-5xl md:text-5xl font-bold text-white leading-tight">
            Providing solutions of<br />every kind
          </h2>
        </div>
      </Container>
      
      {/* Products Swiper Carousel */}
      <div className="container-fluid relative z-10">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={4}
          navigation={false}
          speed={2000}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="service-slider"
          effect="slide"
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
        >
          {products.map((product) => (
            <SwiperSlide
              key={product.id}
            >
              <div className="service-box-items">
                {/* Service Thumb - Image Section */}
                {product.image && (
                  <div className="service-thumb">
                    <img
                      decoding="async"
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                    {/* Icon Overlay */}
                    <div className="icon">
                      <img 
                        decoding="async" 
                        src={cardIcon} 
                        alt=""
                      />
                    </div>
                  </div>
                )}
                
                {/* Service Content */}
                <div className="service-content">
                  <h2 className="number">{String(product.id).padStart(2, '0')}</h2>
                  <h3>
                    <Link 
                      to={`/products/${product.slug}`}
                    >
                      {product.name}
                    </Link>
                  </h3>
                  <p></p>
                  <Link 
                    to={`/products/${product.slug}`}
                    className="link-btn group"
                  >
                    Explore More <i className="fas fa-arrow-right arrow-up-right group-hover:hidden"></i><i ></i>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

