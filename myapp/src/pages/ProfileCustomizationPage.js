import React, { useState } from 'react';
import Footer from '../components/Footer';

const ProfileCustomizationPage = () => {
  const [formData, setFormData] = useState({
    travelStyle: '',
    budget: '',
    destinations: [],
    pace: '',
    activities: [],
    accommodation: '',
    dietary: [],
    notifications: false,
    currency: 'USD'
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      if (checked) {
        setFormData(prev => ({
          ...prev,
          [name]: [...(prev[name] || []), value]
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          [name]: prev[name].filter(item => item !== value)
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Profile preferences saved successfully! We\'ll personalize your travel experience based on your preferences.');
    console.log('Profile Data:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Customize Your Profile</h1>
            <p className="text-gray-600 text-lg mb-8">
              Help us understand your travel preferences so we can provide personalized recommendations and deals.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Travel Style */}
              <div className="border-b pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Travel Style</h2>
                <div className="space-y-3">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="travelStyle"
                      value="adventure"
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-700">🎒 Adventure & Exploration</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="travelStyle"
                      value="luxury"
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-700">✨ Luxury & Comfort</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="travelStyle"
                      value="budget"
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-700">💰 Budget-Friendly</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="travelStyle"
                      value="cultural"
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-700">🏛️ Cultural Immersion</span>
                  </label>
                </div>
              </div>

              {/* Budget Range */}
              <div className="border-b pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Budget Range</h2>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select your budget range</option>
                  <option value="under-1000">Under $1,000</option>
                  <option value="1000-2500">$1,000 - $2,500</option>
                  <option value="2500-5000">$2,500 - $5,000</option>
                  <option value="5000-10000">$5,000 - $10,000</option>
                  <option value="above-10000">Above $10,000</option>
                </select>
              </div>

              {/* Preferred Destinations */}
              <div className="border-b pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Preferred Destinations</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Europe', 'Asia', 'Americas', 'Africa', 'Middle East', 'Oceania'].map(dest => (
                    <label key={dest} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="destinations"
                        value={dest}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">{dest}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Travel Pace */}
              <div className="border-b pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Travel Pace</h2>
                <div className="space-y-3">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="pace"
                      value="fast"
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-700">⚡ Fast-paced (Multiple cities per week)</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="pace"
                      value="moderate"
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-700">🚶 Moderate (1-2 cities per week)</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="pace"
                      value="slow"
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-3 text-gray-700">🛋️ Slow & Relaxed (Deep exploration)</span>
                  </label>
                </div>
              </div>

              {/* Activities */}
              <div className="border-b pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Preferred Activities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Beach', 'Mountains', 'Museums', 'Food Tours', 'Shopping', 'Nightlife', 'Hiking', 'Water Sports', 'Photography'].map(activity => (
                    <label key={activity} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="activities"
                        value={activity}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">{activity}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Accommodation */}
              <div className="border-b pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Accommodation Preference</h2>
                <select
                  name="accommodation"
                  value={formData.accommodation}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select accommodation type</option>
                  <option value="luxury-hotel">Luxury Hotels</option>
                  <option value="boutique">Boutique Hotels</option>
                  <option value="airbnb">Airbnb & Vacation Rentals</option>
                  <option value="hostels">Hostels</option>
                  <option value="resorts">Resorts</option>
                  <option value="mixed">Mix of Options</option>
                </select>
              </div>

              {/* Dietary Preferences */}
              <div className="border-b pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Dietary Preferences</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Vegetarian', 'Vegan', 'Gluten-Free', 'Halal', 'Kosher', 'None'].map(diet => (
                    <label key={diet} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="dietary"
                        value={diet}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">{diet}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Currency */}
              <div className="border-b pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Preferred Currency</h2>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="AUD">AUD - Australian Dollar</option>
                  <option value="CAD">CAD - Canadian Dollar</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                </select>
              </div>

              {/* Notifications */}
              <div className="pb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Notifications</h2>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="notifications"
                    checked={formData.notifications}
                    onChange={(e) => setFormData(prev => ({ ...prev, notifications: e.target.checked }))}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="ml-3 text-gray-700">🔔 Enable notifications for personalized deals and recommendations</span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Save Preferences
                </button>
                <button
                  type="reset"
                  className="flex-1 px-6 py-3 bg-gray-300 text-gray-900 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                >
                  Reset
                </button>
              </div>
            </form>

            {/* Summary */}
            <div className="mt-12 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-2">✨ Benefits of Customization</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✅ Personalized flight and hotel recommendations</li>
                <li>✅ Exclusive deals tailored to your budget and preferences</li>
                <li>✅ Early access to flights and deals that match your interests</li>
                <li>✅ Better search results based on your style</li>
                <li>✅ Customized alerts for price drops and special events</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProfileCustomizationPage;
