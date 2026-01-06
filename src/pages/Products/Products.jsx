import { Link } from 'react-router-dom';
import { Container } from '../../components/Container/Container';
import { products } from '../../data/products';
import SafetyPolymerImage from '../../assets/product images/SafetyPolymer.webp';
import EventsSafetyImage from '../../assets/product images/EventsSafety.jpg';
import MightyTapesImage from '../../assets/product images/MightyTapes.png';
import SafetyLightingsImage from '../../assets/product images/SafetyLightings.jpeg';
import ProfilgateImage from '../../assets/product images/Profilgate.jpg';
import SolanSafetyImage from '../../assets/product images/SolanSafety.png';

export const Products = () => {
  return (
    <main className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-white to-gray-100 text-gray-800 py-20">
        <Container>
          <h1 className="text-5xl font-bold m-0 mb-4 text-center">Our Products</h1>
          <p className="text-2xl text-center text-[#2563eb] m-0">
            Comprehensive safety solutions for industrial and warehouse environments
          </p>
        </Container>
      </section>
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8">
            {products.map((product) => (
              <div 
                key={product.id} 
                className={`rounded-lg p-8 transition-all hover:-translate-y-1 hover:shadow-lg relative overflow-hidden ${
                  (product.id === 1 || product.id === 2 || product.id === 3 || product.id === 4 || product.id === 5 || product.id === 6) ? '' : 'bg-gray-100'
                }`}
                style={
                  product.id === 1 ? {
                    backgroundImage: `url(${SafetyPolymerImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  } : product.id === 2 ? {
                    backgroundImage: `url(${EventsSafetyImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  } : product.id === 3 ? {
                    backgroundImage: `url(${MightyTapesImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  } : product.id === 4 ? {
                    backgroundImage: `url(${SafetyLightingsImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  } : product.id === 5 ? {
                    backgroundImage: `url(${ProfilgateImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  } : product.id === 6 ? {
                    backgroundImage: `url(${SolanSafetyImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  } : {}
                }
              >
                {/* Overlay for better text readability on background image */}
                {(product.id === 1 || product.id === 2 || product.id === 3 || product.id === 4 || product.id === 5 || product.id === 6) && (
                  <div className="absolute inset-0 bg-black/40 rounded-lg"></div>
                )}
                <div className={`text-6xl font-black mb-4 relative z-10 ${
                  (product.id === 1 || product.id === 2 || product.id === 3 || product.id === 4 || product.id === 5 || product.id === 6) ? 'text-white/30' : 'text-blue-500/20'
                }`}>
                  {String(product.id).padStart(2, '0')}
                </div>
                <h2 className={`text-2xl font-bold mb-4 relative z-10 ${
                  (product.id === 1 || product.id === 2 || product.id === 3 || product.id === 4 || product.id === 5 || product.id === 6) ? 'text-white' : ''
                }`}>
                  <Link 
                    to={`/products/${product.slug}`} 
                    className={`no-underline transition-colors relative z-10 ${
                      (product.id === 1 || product.id === 2 || product.id === 3 || product.id === 4 || product.id === 5 || product.id === 6)
                        ? 'text-white hover:text-blue-300' 
                        : 'text-[#0f172a] hover:text-[#2563eb]'
                    }`}
                  >
                    {product.name}
                  </Link>
                </h2>
                <p className={`mb-6 leading-relaxed relative z-10 ${
                  (product.id === 1 || product.id === 2 || product.id === 3 || product.id === 4 || product.id === 5 || product.id === 6) ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {product.description}
                </p>
                <Link 
                  to={`/products/${product.slug}`} 
                  className={`no-underline font-semibold transition-colors relative z-10 ${
                    (product.id === 1 || product.id === 2 || product.id === 3 || product.id === 4 || product.id === 5 || product.id === 6)
                      ? 'text-white hover:text-blue-300' 
                      : 'text-[#2563eb] hover:text-[#1d4ed8]'
                  }`}
                >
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

