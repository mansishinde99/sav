import { useParams, Link } from 'react-router-dom';
import { Container } from '../../components/Container/Container';
import { blogPosts } from '../../data/blog';
import { Button } from '../../components/Button/Button';

export const BlogDetail = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main className="min-h-screen pt-20">
        <Container>
          <div className="text-center py-20">
            <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
            <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
            <Link to="/blog">
              <Button variant="primary">Back to Blog</Button>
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
            <Link to="/" className="text-[#2563eb] no-underline hover:underline">Home</Link> / <Link to="/blog" className="text-[#2563eb] no-underline hover:underline">Blog</Link> / {post.title}
          </div>
          <div className="flex gap-4 mb-6 text-sm text-gray-600">
            <span>By {post.author}</span>
            <span>{post.date}</span>
          </div>
          <h1 className="text-5xl font-bold m-0">{post.title}</h1>
        </Container>
      </section>
      <section className="py-20 bg-white">
        <Container>
          <article>
            <div className="max-w-4xl mx-auto mb-8">
              <p className="text-lg leading-relaxed mb-6">{post.excerpt}</p>
              <p className="text-lg leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <h2 className="text-3xl font-bold mb-4">Key Benefits</h2>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li>Enhanced safety and security</li>
                <li>Improved operational efficiency</li>
                <li>Cost-effective solutions</li>
                <li>Expert support and maintenance</li>
              </ul>
              <p className="text-lg leading-relaxed mb-6">
                At Savira Systek, we are committed to providing the best solutions for your
                industrial and warehouse safety needs. Contact us today to learn more about how
                we can help improve your operations.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <Link to="/contact">
                <Button variant="primary">Get in Touch</Button>
              </Link>
            </div>
          </article>
        </Container>
      </section>
    </main>
  );
};

