import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  featured_image?: string;
  slug: string;
  created_at: string;
}

const BLOG_POSTS: BlogPost[] = [
    {
      id: '1',
      title: 'Building Modern Web Applications with React and TypeScript',
      excerpt: 'Learn how to leverage the power of TypeScript in your React projects for better type safety and developer experience.',
      featured_image: 'https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=600',
      slug: 'react-typescript-guide',
      created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      title: '10 CSS Tricks Every Developer Should Know',
      excerpt: 'Discover powerful CSS techniques that will make your styling workflow more efficient and your designs more impressive.',
      featured_image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=600',
      slug: 'css-tricks',
      created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '3',
      title: 'Optimizing Web Performance: A Complete Guide',
      excerpt: 'Explore essential techniques for improving your website\'s loading speed and overall performance metrics.',
      featured_image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=600',
      slug: 'web-performance-guide',
      created_at: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-5xl font-bold text-center mb-4 text-white">
          Latest Articles
        </h2>
        <div className="w-24 h-1 bg-green-400 mx-auto mb-4 rounded-full"></div>
        <p className="text-center text-slate-400 mb-16 text-lg">
          Sharing insights and knowledge about web development
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => (
            <article
              key={post.id}
              className="group bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700 hover:border-green-500/40 transform hover:-translate-y-0.5 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={post.featured_image ?? 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=600'}
                  alt={post.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(post.created_at)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>5 min read</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-green-400 transition-colors leading-tight">
                  {post.title}
                </h3>

                <p className="text-slate-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <a
                  href={`#blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 font-semibold group/link"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-5 h-5 transform group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#blog"
            className="inline-block bg-green-500 text-slate-950 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-400 transform hover:scale-[1.02] transition-all duration-300"
          >
            View All Articles
          </a>
        </div>
      </div>
    </section>
  );
}
