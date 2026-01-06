import { Link } from 'react-router-dom';
import { Container } from '../../components/Container/Container';
import { blogPosts } from '../../data/blog';

export const Blog = () => {
  return (
    <main className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-white to-gray-100 text-gray-800 py-20">
        <Container>
          <h1 className="text-5xl font-bold m-0 mb-4 text-center">Blog & News</h1>
          <p className="text-2xl text-center text-[#2563eb] m-0">
            Stay updated with the latest insights and news from Savira Systek
          </p>
        </Container>
      </section>
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-gray-100 rounded-lg overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="p-8">
                  <div className="flex gap-4 mb-4 text-sm text-gray-600">
                    <span className="font-semibold">By {post.author}</span>
                    <span>{post.date}</span>
                  </div>
                  <h2 className="text-2xl font-bold m-0 mb-4">
                    <Link to={`/blog/${post.slug}`} className="text-[#0f172a] no-underline transition-colors hover:text-[#2563eb]">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-gray-600 leading-relaxed m-0 mb-5">{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="text-[#2563eb] no-underline font-semibold transition-colors hover:text-[#1d4ed8]">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
};

