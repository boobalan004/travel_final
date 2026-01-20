import React from 'react';
import Footer from '../components/Footer';

const CookiePolicyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Cookie Policy</h1>
            <p className="text-gray-500 mb-8">Last updated: January 2026</p>

            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. What Are Cookies?</h2>
                <p>
                  Cookies are small text files that are stored on your device when you visit our website. 
                  They help us recognize you on your next visit and remember your preferences.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Types of Cookies We Use</h2>
                <div className="space-y-4 mt-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">Essential Cookies</h3>
                    <p>These cookies are necessary for the website to function and cannot be disabled.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Performance Cookies</h3>
                    <p>These cookies help us understand how visitors interact with our website.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Functional Cookies</h3>
                    <p>These cookies remember your preferences and settings to enhance your experience.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Marketing Cookies</h3>
                    <p>These cookies are used to deliver personalized advertisements and track marketing effectiveness.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">3. Managing Cookies</h2>
                <p>
                  Most web browsers allow you to control cookies through your browser settings. 
                  You can choose to disable all cookies or to be notified when a cookie is being sent. 
                  However, some website features may not function properly if cookies are disabled.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">4. Third-Party Cookies</h2>
                <p>
                  Some of our pages may contain content from third-party providers (e.g., analytics services, 
                  advertising partners) which may set their own cookies.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5. Changes to This Policy</h2>
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in our practices 
                  or for other operational, legal, or regulatory reasons.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">6. Contact Us</h2>
                <p>
                  If you have questions about our cookie practices, please contact us at cookies@rohil.com
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CookiePolicyPage;
