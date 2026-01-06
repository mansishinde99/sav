import { Container } from '../Container/Container';

export const ManufacturingSection = () => {
  return (
    <section 
      className="py-20 bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: 'url(https://savirasystek.com/wp-content/uploads/2024/08/bg-1-1.jpg)'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-white/30 z-0"></div>
      <Container maxWidth="xl" className="relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* Left Side - Text Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">We Manufacture</h2>
            
            {/* Divider */}
            <div className="border-t border-blue-300 mb-2">
              <span className="block w-full"></span>
            </div>

            {/* Text Content */}
            <div className="text-md text-gray-700 leading-normal space-y-6">
              <p>
                Our streamlined industrial solutions are designed to enhance manufacturing efficiency by integrating advanced automation and handling technologies. We specialize in Material Handling Systems, Cranes and Hoists, Robotic Automation, and Automated Storage and Retrieval Systems (ASRS). These solutions optimize workflow, reduce manual intervention, and improve operational safety, ultimately leading to increased productivity and cost savings. By leveraging cutting-edge technology, we ensure seamless coordination between machinery and human effort, creating a more agile and responsive manufacturing environment.
              </p>
              <p>
                Our Material Handling Systems facilitate smooth logistics, while our Cranes and Hoists ensure safe and efficient lifting operations. Robotic Automation enhances speed and accuracy, reducing downtime and errors. Meanwhile, ASRS maximizes storage efficiency and retrieval speed, streamlining inventory management.
              </p>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="w-full mt-10 lg:w-2/3">
            <img
              loading="lazy"
              decoding="async"
              src="https://savirasystek.com/wp-content/uploads/2025/03/Mfg-Eff-image.png"
              alt="Manufacturing Efficiency"
              className="w-full h-auto object-contain rounded-lg border border-gray-300"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

