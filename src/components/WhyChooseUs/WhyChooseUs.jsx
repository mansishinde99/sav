import { Container } from '../Container/Container';

export const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-black">
      <Container>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Text Content */}
            <div>
              <h2 className="text-3xl font-bold text-blue-500 mb-8">
                <span className="pb-2 border-b-2 border-blue-500 inline-block">Why Choo</span>se Us
              </h2>
              <p className="text-sm text-white leading-relaxed mb-6">
                At Savira Systek, we specialize in delivering cutting-edge safety solutions and industrial automation that empower businesses to operate more efficiently, safely, and reliably. With a commitment to excellence, we leverage the latest technology to help our clients streamline their operations and reduce risks, all while ensuring the highest standards of quality and performance.
              </p>
              <p className="text-sm text-white leading-relaxed">
                Our mission is simple: To transform your business through innovative safety solutions and advanced industrial automation systems that enhance productivity, improve safety, and drive long-term success. Whether you're looking to automate processes, optimize safety protocols, or enhance operational efficiency, our team provides tailored solutions that align with your unique needs and goals.
              </p>
            </div>
            
            {/* YouTube Video */}
            <div className="w-full">
              <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg shadow-lg">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/mrmersdREsg?autoplay=1&mute=1&loop=1&controls=0&modestbranding=1&rel=0"
                  title="A SAFE - Traffic Gate Impact Test | SAVIRA SYSTEK"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

