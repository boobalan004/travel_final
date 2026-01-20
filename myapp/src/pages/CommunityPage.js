import React from 'react';
import Footer from '../components/Footer';

const CommunityPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Join Our Community</h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6 mb-12">
              <p>
                Our community is a vibrant space where travelers from around the world share experiences, 
                tips, and recommendations. Connect with fellow travelers and discover new adventures together.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Ways to Get Involved</h2>
              <ul className="list-disc list-inside space-y-3">
                <li>Share travel stories and photos from your trips</li>
                <li>Ask for recommendations and travel advice</li>
                <li>Participate in community events and challenges</li>
                <li>Write reviews for destinations and hotels</li>
                <li>Connect with travel enthusiasts and make new friends</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Community Guidelines</h2>
              <p>
                We ask all community members to be respectful, helpful, and constructive in their interactions:
              </p>
              <ul className="list-disc list-inside space-y-3">
                <li>Be respectful of all community members</li>
                <li>Share honest and helpful experiences</li>
                <li>No spam or promotional content</li>
                <li>Report inappropriate behavior</li>
                <li>Help others with travel advice and recommendations</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-bold text-gray-900 mb-3">📱 Mobile App</h3>
                <p className="text-gray-600">Download our app to access the community on the go and get push notifications for new content.</p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-bold text-gray-900 mb-3">💬 Forum</h3>
                <p className="text-gray-600">Participate in active discussions, ask questions, and share your travel experiences with the community.</p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-bold text-gray-900 mb-3">🎉 Events</h3>
                <p className="text-gray-600">Attend community meetups and travel events happening in your area or around the world.</p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-bold text-gray-900 mb-3">⭐ Rewards</h3>
                <p className="text-gray-600">Earn badges and rewards for active participation and helping fellow community members.</p>
              </div>
            </div>

            <div className="text-center bg-white rounded-lg shadow-lg p-8">
              <p className="text-gray-700 mb-6 text-lg">Ready to connect with travelers worldwide?</p>
              <p className="text-gray-600 mb-8">If you're interested in joining our community, please contact us:</p>
              
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900">Email:</p>
                  <a href="mailto:community@rohil.com" className="text-blue-600 hover:text-blue-700 text-lg">
                    community@rohil.com
                  </a>
                </div>
                
                <div>
                  <p className="font-semibold text-gray-900">Community Manager:</p>
                  <a href="tel:+1234567890" className="text-blue-600 hover:text-blue-700 text-lg">
                    +1 (234) 567-890
                  </a>
                </div>
                
                <div>
                  <p className="font-semibold text-gray-900">Alternative Contact:</p>
                  <a href="mailto:support@rohil.com" className="text-blue-600 hover:text-blue-700 text-lg">
                    support@rohil.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CommunityPage;
