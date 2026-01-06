import { Container } from '../../components/Container/Container';

export const WhySavira = () => {
  return (
    <main className="min-h-screen pt-20 md:pt-15">
      <section className="bg-gradient-to-br from-white to-gray-100 text-gray-800 py-20 md:py-15">
        <Container>
          <h1 className="text-5xl font-bold m-0 mb-4 text-center md:text-4xl">Why Savira</h1>
          <p className="text-2xl text-center text-[#2563eb] m-0 md:text-lg">
            Your trusted partner in industrial and warehouse safety solutions
          </p>
        </Container>
      </section>
      <section className="py-20 bg-white md:py-15">
        <Container>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-10 md:grid-cols-1">
            <div className="p-8 bg-gray-100 rounded-lg">
              <h2 className="text-3xl font-bold text-[#0f172a] m-0 mb-4">Our Mission</h2>
              <p className="text-base leading-relaxed text-gray-600 m-0">
                At Savira Systek, we are committed to providing comprehensive safety solutions
                that protect your workforce and enhance operational efficiency. Our mission is to
                be your trusted partner in creating safer industrial and warehouse environments.
              </p>
            </div>
            <div className="p-8 bg-gray-100 rounded-lg">
              <h2 className="text-3xl font-bold text-[#0f172a] m-0 mb-4">Our Expertise</h2>
              <p className="text-base leading-relaxed text-gray-600 m-0">
                With years of experience in the industry, we specialize in delivering cutting-edge
                safety products and Industry 4.0 solutions. Our team of experts works closely with
                clients to understand their unique needs and provide tailored solutions.
              </p>
            </div>
            <div className="p-8 bg-gray-100 rounded-lg">
              <h2 className="text-3xl font-bold text-[#0f172a] m-0 mb-4">Quality Assurance</h2>
              <p className="text-base leading-relaxed text-gray-600 m-0">
                We maintain the highest standards of quality in all our products and services.
                Every solution we provide undergoes rigorous testing to ensure reliability,
                durability, and compliance with industry standards.
              </p>
            </div>
            <div className="p-8 bg-gray-100 rounded-lg">
              <h2 className="text-3xl font-bold text-[#0f172a] m-0 mb-4">Customer Commitment</h2>
              <p className="text-base leading-relaxed text-gray-600 m-0">
                Your safety is our priority. We are dedicated to providing exceptional customer
                service and ongoing support to ensure your operations run smoothly and safely.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

