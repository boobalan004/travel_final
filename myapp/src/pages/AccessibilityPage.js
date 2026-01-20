import React from 'react';
import Footer from '../components/Footer';

const AccessibilityPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Accessibility</h1>
            <p className="text-gray-500 mb-8">Last updated: January 2026</p>

            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Commitment</h2>
                <p>
                  Rohil is committed to ensuring digital accessibility for people with disabilities. 
                  We continually improve the user experience for everyone and apply the relevant accessibility standards.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Accessibility Features</h2>
                <p>Our website includes the following accessibility features:</p>
                <ul className="list-disc list-inside space-y-3 mt-3">
                  <li><strong>Keyboard Navigation:</strong> All features are accessible via keyboard</li>
                  <li><strong>Screen Reader Support:</strong> Compatible with popular screen readers</li>
                  <li><strong>Color Contrast:</strong> High contrast text for better readability</li>
                  <li><strong>Resizable Text:</strong> Users can adjust font sizes</li>
                  <li><strong>Alternative Text:</strong> Images include descriptive alt text</li>
                  <li><strong>Skip Links:</strong> Ability to skip to main content</li>
                  <li><strong>Captions:</strong> Video content includes captions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Accessibility Standards</h2>
                <p>
                  We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards 
                  issued by the World Wide Web Consortium (W3C).
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Assistive Technology Support</h2>
                <p>
                  We test our website with various assistive technologies and browsers to ensure compatibility. 
                  If you experience any accessibility issues, please let us know.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Accessibility Support</h2>
                <p>
                  If you encounter any accessibility barriers or need assistance, please contact our support team:
                </p>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="font-semibold text-gray-900">Email:</p>
                  <a href="mailto:accessibility@rohil.com" className="text-blue-600 hover:text-blue-700">
                    accessibility@rohil.com
                  </a>
                  <p className="font-semibold text-gray-900 mt-3">Phone:</p>
                  <a href="tel:+1234567890" className="text-blue-600 hover:text-blue-700">
                    +1 (234) 567-890
                  </a>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Feedback & Improvement</h2>
                <p>
                  Your feedback helps us improve accessibility. If you have suggestions for improvements 
                  or notice any barriers, please share your feedback with us at accessibility@rohil.com
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Third-Party Content</h2>
                <p>
                  Some content on our website is provided by third parties. While we work to ensure 
                  accessibility across all content, we encourage you to report any accessibility issues.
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

export default AccessibilityPage;
