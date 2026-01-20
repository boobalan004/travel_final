import React from 'react';
import Footer from '../components/Footer';

const PressPage = () => {
  const releases = [
    {
      date: 'January 12, 2026',
      title: 'Rohil Launches New AI-Powered Travel Recommendations',
      excerpt: 'Revolutionary AI technology helps travelers find perfect destinations based on their preferences.'
    },
    {
      date: 'December 28, 2025',
      title: 'Rohil Reaches 1 Million Active Users Milestone',
      excerpt: 'Platform celebrates growth and continues expansion into new markets worldwide.'
    },
    {
      date: 'December 15, 2025',
      title: 'Partnership with Major Airlines Brings Exclusive Deals',
      excerpt: 'Travelers now get access to exclusive flight discounts through strategic partnerships.'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Press & Media</h1>
            
            <div className="mb-12">
              <p className="text-gray-700 text-lg mb-8">
                Stay updated with the latest news and announcements from Rohil.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Press Releases</h2>
            <div className="space-y-6">
              {releases.map((release, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-6 py-3 hover:bg-gray-50 rounded transition-colors">
                  <p className="text-sm text-gray-500 font-semibold mb-1">{release.date}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{release.title}</h3>
                  <p className="text-gray-600">{release.excerpt}</p>
                  <a href="#" className="text-blue-600 font-semibold text-sm hover:text-blue-700 mt-2 inline-block">
                    Read Full Release →
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Media Kit</h2>
              <p className="text-gray-700 mb-6">
                For media inquiries, high-resolution images, and more information, please contact our press team.
              </p>
              <a href="mailto:press@rohil.com" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Contact Press Team
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PressPage;
