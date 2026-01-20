import React from 'react';
import Footer from '../components/Footer';

const HelpCenterPage = () => {
  const faqs = [
    {
      q: 'How do I book a flight?',
      a: 'Use our flight search tool to find available flights, select your preferred option, and complete the booking process with your payment details.'
    },
    {
      q: 'Can I modify my booking?',
      a: 'Yes, you can modify bookings from your account up to 24 hours before your flight. Some restrictions may apply based on your ticket type.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept Visa, Mastercard, PayPal, and American Express. All transactions are secure and encrypted.'
    },
    {
      q: 'How can I track my booking?',
      a: 'Log into your account and navigate to "My Bookings" to view all your reservations and their current status.'
    },
    {
      q: 'Is there a refund policy?',
      a: 'Refund policies vary by airline and hotel. Please check your booking confirmation for specific terms and conditions.'
    },
    {
      q: 'How do I contact customer support?',
      a: 'You can reach our support team 24/7 via live chat, email, or phone. Visit our Contact Us page for details.'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Help Center</h1>
            
            <div className="mb-12">
              <input
                type="search"
                placeholder="Search help articles..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-colors">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Still Need Help?</h2>
              <p className="text-gray-700 mb-6">
                Our support team is here to help. Contact us anytime and we'll get back to you as soon as possible.
              </p>
              <div className="space-y-3">
                <p className="text-gray-700">
                  <span className="font-semibold">Email:</span> <a href="mailto:support@rohil.com" className="text-blue-600 hover:text-blue-700 transition-colors">support@rohil.com</a>
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Phone:</span> <a href="tel:+1234567890" className="text-blue-600 hover:text-blue-700 transition-colors">+1 (234) 567-890</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HelpCenterPage;
