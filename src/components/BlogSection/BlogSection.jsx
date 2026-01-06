import { Link } from 'react-router-dom';
import { blogPosts } from '../../data/blog';
import backgroundImage from '../../assets/home images/bg-1-1.jpg';
import latest1 from '../../assets/home images/lastest1.png';
import latest2 from '../../assets/home images/latest2.png';

export const BlogSection = () => {
  const featuredPosts = blogPosts.slice(0, 2);
  
  // Map images to posts
  const postImages = {
    1: latest1, // Hand Pallet Truck
    2: latest2, // Mobile Ramps
  };

  return (
    <section 
      className="py-20 bg-cover bg-center bg-no-repeat bg-fixed relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-white/80 z-0"></div>
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-blue-500 uppercase tracking-wider mb-4">LATEST NEWS</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900">Latest News & Blog</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {featuredPosts.map((post) => (
            <article key={post.id} className="overflow-hidden">
              {postImages[post.id] && (
                <div className="w-full h-64 overflow-hidden relative border-4 border-white">
                  <img
                    src={postImages[post.id]}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay with author and date */}
                  <div className="absolute bottom-4 left-4 bg-white px-3 py-2 rounded flex items-center gap-3 shadow-md">
                    <i className="fas fa-user text-gray-600"></i>
                    <span className="text-sm font-semibold text-gray-700">By {post.author}</span>
                    <i className="fas fa-calendar text-gray-600"></i>
                    <span className="text-sm text-gray-700">{post.date}</span>
                  </div>
                </div>
              )}
              <div className="bg-gray-900 p-6">
                <h3 className="text-xl md:text-2xl font-bold mb-4 leading-tight">
                  <Link to={`/blog/${post.slug}`} className="text-white no-underline transition-colors hover:text-blue-400">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-white text-sm leading-relaxed m-0 opacity-90">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

