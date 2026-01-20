import React from 'react';
import Footer from '../components/Footer';

const CareersPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Careers</h1>
            
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="text-xl text-gray-800 leading-relaxed">
                We are not currently hiring, but please check back later for updates.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CareersPage;
