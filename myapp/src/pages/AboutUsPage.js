import React from 'react';
import Footer from '../components/Footer';

const AboutUsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                Welcome to Rohil, your gateway to unforgettable travel experiences around the world. 
                We are dedicated to helping travelers discover amazing destinations, find the best deals, 
                and create memories that last a lifetime.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Our Mission</h2>
              <p>
                Our mission is to make travel accessible, affordable, and enjoyable for everyone. 
                We believe that travel has the power to enrich lives, broaden perspectives, and create 
                meaningful connections across cultures.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">What We Offer</h2>
              <ul className="list-disc list-inside space-y-3">
                <li>Curated destination guides and travel recommendations</li>
                <li>Best flight and hotel deals from top airlines and hotels worldwide</li>
                <li>Easy-to-use booking platform with secure payment options</li>
                <li>24/7 customer support to help with your travel needs</li>
                <li>Personalized travel experiences tailored to your preferences</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mt-8">Why Choose Rohil?</h2>
              <p>
                With years of experience in the travel industry, we've built a platform that 
                combines convenience, affordability, and exceptional service. Our team is passionate 
                about travel and committed to helping you plan the perfect trip.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUsPage;
