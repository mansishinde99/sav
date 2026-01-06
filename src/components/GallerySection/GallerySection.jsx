import { Container } from '../Container/Container';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import Before2 from '../../assets/home images/Before-2.png';
import Before3 from '../../assets/home images/Before3.png';
import Before from '../../assets/home images/Before.png';

export const GallerySection = () => {
  const galleryItems = [
    { 
      id: 1, 
      beforeImage: Before2,
      afterImage: Before2, // Replace with actual After image
      beforeLabel: 'Before 2'
    },
    { 
      id: 2, 
      beforeImage: Before3,
      afterImage: Before3, // Replace with actual After image
      beforeLabel: 'Before3'
    },
    { 
      id: 3, 
      beforeImage: Before,
      afterImage: Before, // Replace with actual After image
      beforeLabel: 'Before'
    },
  ];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-blue-500 uppercase tracking-wider mb-4">Our Project</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900">Explore Our Project</h3>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={3}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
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
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="project-carousel"
          >
            {galleryItems.map((item) => (
              <SwiperSlide key={item.id}>
                  {/* Before Section */}
                  <div className="relative h-96 overflow-hidden rounded-lg">
                    <img
                      src={item.beforeImage}
                      alt={`${item.beforeLabel} - Before`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  
                  
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  );
};

