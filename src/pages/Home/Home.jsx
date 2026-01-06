import { Hero } from '../../components/Hero/Hero';
import { AboutSection } from '../../components/AboutSection/AboutSection';
import { ManufacturingSection } from '../../components/ManufacturingSection/ManufacturingSection';
import { ProductsGrid } from '../../components/ProductsGrid/ProductsGrid';
import { WhyChooseUs } from '../../components/WhyChooseUs/WhyChooseUs';
import { GallerySection } from '../../components/GallerySection/GallerySection';
import { BlogSection } from '../../components/BlogSection/BlogSection';
import { GetInTouchSection } from '../../components/GetInTouchSection/GetInTouchSection';
import { ContactInfoBanner } from '../../components/ContactInfoBanner/ContactInfoBanner';

export const Home = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <AboutSection />
      <ManufacturingSection />
      <ProductsGrid />
      <WhyChooseUs />
      <GallerySection />
      <BlogSection />
      <GetInTouchSection />
      {/* <ContactInfoBanner /> */}
    </main>
  );
};

