import { Link } from 'react-router-dom';
import { Container } from '../../components/Container/Container';

const manufacturingServices = [
  {
    id: 1,
    title: 'Industrial Automation',
    slug: 'industrial-automation',
    description:
      'Advanced automation solutions to streamline your manufacturing processes and increase productivity.',
  },
  {
    id: 2,
    title: 'Material Handling System',
    slug: 'material-handling-system',
    description:
      'Comprehensive material handling systems designed to optimize your warehouse operations.',
  },
];

export const Manufacturing = () => {
  return (
    <main className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-white to-gray-100 text-gray-800 py-20">
        <Container>
          <h1 className="text-5xl font-bold m-0 mb-4 text-center">Manufacturing Solutions</h1>
          <p className="text-2xl text-center text-[#2563eb] m-0">
            Industry 4.0 solutions for modern manufacturing and material handling
          </p>
        </Container>
      </section>
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8">
            {manufacturingServices.map((service) => (
              <div key={service.id} className="bg-gray-100 rounded-lg p-8 transition-all hover:-translate-y-1 hover:shadow-lg">
                <h2 className="text-2xl font-bold mb-4">
                  <Link to={`/manufacturing/${service.slug}`} className="text-[#0f172a] no-underline transition-colors hover:text-[#2563eb]">
                    {service.title}
                  </Link>
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <Link to={`/manufacturing/${service.slug}`} className="text-[#2563eb] no-underline font-semibold transition-colors hover:text-[#1d4ed8]">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
};

