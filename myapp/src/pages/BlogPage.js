import React from 'react';
import Footer from '../components/Footer';

const BlogPage = () => {
  const posts = [
    {
      id: 1,
      title: 'Top 10 Destinations to Visit in 2026',
      date: 'January 15, 2026',
      category: 'Travel Guide',
      excerpt: 'Discover the most amazing destinations you should visit this year and why they should be on your bucket list.'
    },
    {
      id: 2,
      title: 'Budget Travel Tips: How to Explore More for Less',
      date: 'January 10, 2026',
      category: 'Budget Travel',
      excerpt: 'Learn practical tips and tricks to make your travel budget stretch further without compromising on experiences.'
    },
    {
      id: 3,
      title: 'Hidden Gems: Lesser-Known European Destinations',
      date: 'January 5, 2026',
      category: 'Europe',
      excerpt: 'Skip the crowds and explore some of Europe\'s most beautiful yet often overlooked destinations.'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Travel Blog</h1>
            <p className="text-gray-600 text-lg">
              Discover travel tips, destination guides, and inspiring stories from our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-48"></div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
                    {post.category}
                  </span>
                  <h2 className="text-xl font-bold text-gray-900 mt-2 mb-3">{post.title}</h2>
                  <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BlogPage;
