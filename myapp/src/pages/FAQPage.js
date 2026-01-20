import React from 'react';
import Footer from '../components/Footer';

const FAQPage = () => {
  const categories = [
    {
      name: 'Booking & Reservations',
      faqs: [
        { q: 'How far in advance should I book?', a: 'We recommend booking 2-3 months in advance for better prices.' },
        { q: 'Can I change my booking?', a: 'Yes, changes can be made up to 24 hours before your trip.' },
      ]
    },
    {
      name: 'Payments & Refunds',
      faqs: [
        { q: 'What are your payment options?', a: 'We accept all major credit cards, debit cards, and digital wallets.' },
        { q: 'What is your refund policy?', a: 'Refunds are processed within 5-7 business days after cancellation.' },
      ]
    },
    {
      name: 'Travel & Destinations',
      faqs: [
        { q: 'Do you provide travel insurance?', a: 'Yes, travel insurance options are available during checkout.' },
        { q: 'What documents do I need?', a: 'A valid passport is required. Check visa requirements for your destination.' },
      ]
    },
    {
      name: 'Account & Support',
      faqs: [
        { q: 'How do I create an account?', a: 'Click "Sign Up" and fill in your details. You\'ll receive a verification email.' },
        { q: 'How can I reset my password?', a: 'Click "Forgot Password" on the login page and follow the instructions.' },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
            
            <p className="text-gray-700 text-lg mb-12">
              Find answers to common questions about our services. If you can't find what you're looking for, 
              please contact our support team.
            </p>

            <div className="space-y-12">
              {categories.map((category, catIdx) => (
                <div key={catIdx}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-blue-500">
                    {category.name}
                  </h2>
                  
                  <div className="space-y-4">
                    {category.faqs.map((faq, idx) => (
                      <details key={idx} className="group border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors cursor-pointer">
                        <summary className="flex justify-between items-center font-semibold text-gray-900 select-none">
                          {faq.q}
                          <span className="ml-3 text-blue-600">▼</span>
                        </summary>
                        <p className="text-gray-600 mt-4 pt-4 border-t border-gray-200">
                          {faq.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200 text-center">
              <p className="text-gray-700 mb-4">Didn't find your answer?</p>
              <a href="/help-center" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Visit Help Center
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FAQPage;
