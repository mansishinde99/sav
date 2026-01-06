import { useParams, Link } from 'react-router-dom';
import { Container } from '../../components/Container/Container';
import { products } from '../../data/products';
import { Button } from '../../components/Button/Button';

export const ProductDetail = () => {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <main className="min-h-screen pt-20">
        <Container>
          <div className="text-center py-20">
            <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
            <Link to="/products">
              <Button variant="primary">Back to Products</Button>
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-white to-gray-100 text-gray-800 py-15">
        <Container>
          <div className="text-sm text-gray-600 mb-6">
            <Link to="/" className="text-[#2563eb] no-underline hover:underline">Home</Link> / <Link to="/products" className="text-[#2563eb] no-underline hover:underline">Products</Link> / {product.name}
          </div>
          <h1 className="text-5xl font-bold m-0">{product.name}</h1>
        </Container>
      </section>
      <section className="py-20 bg-gray-100">
        <Container>
          <div>
            <div className="grid grid-cols-[1fr_1fr] gap-10 lg:grid-cols-1">
              <div className="bg-white rounded-lg p-8 flex items-center justify-center min-h-[400px]">
                <div className="text-gray-400 text-center">Product Image</div>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-4">Product Overview</h2>
                <p className="text-lg leading-relaxed mb-6">{product.description}</p>
                <div className="mb-8">
                  <h3 className="text-2xl font-semibold mb-4">Key Features</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>High-quality materials and construction</li>
                    <li>Compliance with industry safety standards</li>
                    <li>Easy installation and maintenance</li>
                    <li>Durable and long-lasting</li>
                  </ul>
                </div>
                <Link to="/contact">
                  <Button variant="primary">Get a Quote</Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

