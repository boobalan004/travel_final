import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const ServiceDetailsPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const services = {
    weather: {
      title: 'Calculated Weather',
      color: 'blue',
      description: 'Real-time weather insights for your journey',
      fullContent: (
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Why Check Weather Before Traveling?</h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6 md:mb-8">
              Weather conditions significantly impact your travel experience. From packing the right clothes to planning outdoor activities, our calculated weather feature helps you prepare perfectly for every destination.
            </p>
            <div className="grid md:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
              <div className="bg-white border-l-4 border-blue-500 p-5 md:p-6 rounded-lg shadow-sm">
                <h4 className="font-bold text-gray-900 mb-2 text-base md:text-lg">Smart Preparation</h4>
                <p className="text-gray-600 text-xs md:text-sm">Pack appropriate clothing and gear based on accurate weather forecasts</p>
              </div>
              <div className="bg-white border-l-4 border-blue-500 p-5 md:p-6 rounded-lg shadow-sm">
                <h4 className="font-bold text-gray-900 mb-2 text-base md:text-lg">Activity Planning</h4>
                <p className="text-gray-600 text-xs md:text-sm">Plan outdoor activities with confidence using seasonal weather data</p>
              </div>
              <div className="bg-white border-l-4 border-blue-500 p-5 md:p-6 rounded-lg shadow-sm">
                <h4 className="font-bold text-gray-900 mb-2 text-base md:text-lg">Cost Savings</h4>
                <p className="text-gray-600 text-xs md:text-sm">Travel during ideal seasons to get better prices on accommodations</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Current Weather by Destination</h2>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {[
                { country: 'Japan - Tokyo', temp: '15°C', condition: 'Partly Cloudy', season: 'Spring (Mar-May)', details: 'Cherry blossoms and mild temperatures make spring the perfect time to visit Tokyo' },
                { country: 'Thailand - Bangkok', temp: '28°C', condition: 'Sunny', season: 'November to February', details: 'Cool and dry weather ideal for exploring temples and street markets' },
                { country: 'Switzerland - Zurich', temp: '4°C', condition: 'Light Snow', season: 'Winter (Dec-Feb)', details: 'Perfect for skiing and enjoying Alpine landscapes covered in snow' },
                { country: 'Mexico - Cancun', temp: '26°C', condition: 'Tropical Showers', season: 'November to April', details: 'Warm weather with occasional afternoon showers, great for beach activities' },
              ].map((item, idx) => (
                <div key={idx} className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-5 md:p-7 rounded-xl md:rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-bold text-base md:text-lg text-gray-900 flex-1">{item.country}</h4>
                    <span className="text-2xl md:text-3xl font-bold text-blue-600 ml-2">{item.temp}</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <p className="text-xs md:text-sm"><span className="font-semibold text-gray-900">Condition:</span> <span className="text-gray-700">{item.condition}</span></p>
                    <p className="text-xs md:text-sm"><span className="font-semibold text-gray-900">Best Season:</span> <span className="text-gray-700">{item.season}</span></p>
                  </div>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed border-t border-blue-100 pt-3">{item.details}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 md:p-10 text-white">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Pro Tips for Weather Planning</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Get instant weather updates before you book your trip to ensure optimal travel conditions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Set weather alerts for your favorite destinations and save money by traveling during ideal seasons</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Compare weather patterns across multiple months to find your perfect travel window</span>
              </li>
            </ul>
          </section>
        </div>
      ),
    },
    flights: {
      title: 'Best Flights',
      color: 'amber',
      description: 'Handpicked routes with best prices & schedules',
      fullContent: (
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Find Your Perfect Flight</h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              Compare prices from 300+ airlines and find the best routes with competitive pricing, convenient schedules, and excellent service. Our advanced algorithm helps you save time and money on your bookings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Popular Routes & Best Deals</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-lg">
              <table className="w-full text-sm md:text-base">
                <thead>
                  <tr className="bg-gradient-to-r from-amber-600 to-orange-600 text-white">
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left font-bold text-xs md:text-base">Route</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left font-bold text-xs md:text-base hidden sm:table-cell">Airline</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left font-bold text-xs md:text-base">Duration</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left font-bold text-xs md:text-base">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { route: 'New York to London', airline: 'British Airways', duration: '7h 30m', price: '$450', rating: '4.8/5' },
                    { route: 'Tokyo to Singapore', airline: 'Singapore Airlines', duration: '6h 20m', price: '$380', rating: '4.9/5' },
                    { route: 'Paris to Dubai', airline: 'Emirates', duration: '7h 45m', price: '$520', rating: '4.7/5' },
                    { route: 'Los Angeles to Cancun', airline: 'American Airlines', duration: '4h 00m', price: '$240', rating: '4.5/5' },
                  ].map((item, idx) => (
                    <tr key={idx} className={`border-b border-gray-200 hover:bg-orange-50 transition-colors ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                      <td className="px-3 md:px-6 py-3 md:py-4 font-semibold text-gray-900 text-xs md:text-sm">{item.route}</td>
                      <td className="px-3 md:px-6 py-3 md:py-4 text-gray-700 hidden sm:table-cell text-xs md:text-sm">{item.airline}</td>
                      <td className="px-3 md:px-6 py-3 md:py-4 text-gray-700 text-xs md:text-sm">{item.duration}</td>
                      <td className="px-3 md:px-6 py-3 md:py-4">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-2">
                          <span className="font-bold text-amber-600 text-sm md:text-lg">{item.price}</span>
                          <span className="text-xs bg-amber-100 text-amber-800 px-2 md:px-3 py-1 rounded-full font-medium w-fit">{item.rating}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-10">
              <div className="bg-white border border-gray-200 p-5 md:p-6 rounded-xl">
                <h4 className="font-bold text-gray-900 mb-2 md:mb-3 text-base md:text-lg">Price Comparison</h4>
                <p className="text-gray-600 text-xs md:text-sm">Compare prices across multiple airlines in one place and find the best deals instantly</p>
              </div>
              <div className="bg-white border border-gray-200 p-5 md:p-6 rounded-xl">
                <h4 className="font-bold text-gray-900 mb-2 md:mb-3 text-base md:text-lg">Flexible Booking</h4>
                <p className="text-gray-600 text-xs md:text-sm">Flexible date options and multi-city routes to match your travel plans</p>
              </div>
              <div className="bg-white border border-gray-200 p-5 md:p-6 rounded-xl">
                <h4 className="font-bold text-gray-900 mb-2 md:mb-3 text-base md:text-lg">Exclusive Deals</h4>
                <p className="text-gray-600 text-xs md:text-sm">Access exclusive flight deals and special promotions available only to members</p>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-6 md:p-10 text-white">
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Money-Saving Flight Tips</h3>
            <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Book flights on Tuesday to Thursday for up to 40% savings compared to weekend bookings</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Set price alerts to get instant notifications when fares to your dream destinations drop</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Travel during off-peak seasons to unlock the best prices on both flights and accommodations</span>
              </li>
            </ul>
            <button 
              onClick={() => navigate('/flights')}
              className="w-full md:w-auto bg-white text-amber-600 font-bold py-3 md:py-4 px-6 md:px-8 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-all text-sm md:text-base cursor-pointer">
              Find Best Flights Now
            </button>
          </section>
        </div>
      ),
    },
    events: {
      title: 'Local Events',
      color: 'purple',
      description: 'Unforgettable festivals and experiences',
      fullContent: (
        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Experience Local Cultures</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Plan your trip around the world's most magical festivals and events. Immerse yourself in vibrant celebrations, traditions, and unforgettable experiences that showcase the authentic culture of each destination.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Major Festivals Around the World</h2>
            <div className="space-y-4 md:space-y-6">
              {[
                { event: 'Oktoberfest', location: 'Munich, Germany', month: 'September - October', desc: 'The world\'s largest beer festival featuring traditional Bavarian culture, music, food, and festivities attracting millions of visitors annually' },
                { event: 'Diwali Festival', location: 'Pan-India', month: 'October - November', desc: 'The Festival of Lights with vibrant celebrations, fireworks, traditional sweets, and spiritual ceremonies celebrated across India' },
                { event: 'Carnival', location: 'Rio de Janeiro, Brazil', month: 'February - March', desc: 'Spectacular parades with elaborate costumes, samba dancing, and street celebrations making it the world\'s largest carnival' },
                { event: 'Holi', location: 'India', month: 'March', desc: 'The Festival of Colors featuring joyful celebrations with colored powder, music, traditional foods, and family togetherness' },
                { event: 'Christmas Markets', location: 'Cologne, Germany', month: 'November - December', desc: 'Festive seasonal markets offering holiday shopping, mulled wine, handcrafted gifts, and traditional holiday ambiance' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-xl md:rounded-2xl p-5 md:p-8 hover:shadow-lg transition-all">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3 md:mb-4 gap-2">
                    <h4 className="font-bold text-lg md:text-xl text-gray-900">{item.event}</h4>
                    <span className="text-xs md:text-sm font-semibold text-purple-600 bg-purple-100 px-3 md:px-4 py-1 md:py-2 rounded-full w-fit">{item.month}</span>
                  </div>
                  <p className="text-xs md:text-sm font-semibold text-gray-600 mb-2 md:mb-3">Location: {item.location}</p>
                  <p className="text-gray-700 leading-relaxed text-sm md:text-base">{item.desc}</p>
                  <button className="mt-4 md:mt-5 text-purple-600 font-semibold hover:text-purple-700 active:text-purple-800 flex items-center gap-2 text-sm md:text-base py-2 px-3 rounded transition-colors">
                    Learn More →
                  </button>
                </div>
              ))}
            </div>
          </section>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 mt-10 md:mt-12">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl md:rounded-2xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Why Attend Festivals?</h3>
              <ul className="space-y-3 md:space-y-4">
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold text-lg md:text-xl flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm md:text-base">Authentic Culture</p>
                    <p className="text-gray-600 text-xs md:text-sm">Experience genuine local traditions and celebrations</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold text-lg md:text-xl flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm md:text-base">Unique Memories</p>
                    <p className="text-gray-600 text-xs md:text-sm">Create unforgettable moments with new friends</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-600 font-bold text-lg md:text-xl flex-shrink-0">✓</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm md:text-base">Cultural Understanding</p>
                    <p className="text-gray-600 text-xs md:text-sm">Learn about different traditions and beliefs</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl md:rounded-2xl p-6 md:p-10 text-white">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Festival Planning Guide</h3>
              <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                  <span className="text-sm md:text-base">Book your trip 3-4 months in advance for major festivals to secure best hotel rates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                  <span className="text-sm md:text-base">Check visa requirements and travel documents well ahead of your festival trip</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                  <span className="text-sm md:text-base">Join guided tour groups to enhance your festival experience with local insights</span>
                </li>
              </ul>
              <button 
                onClick={() => navigate('/festivals')}
                className="w-full md:w-auto bg-white text-purple-600 font-bold py-3 md:py-4 px-6 md:px-8 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-all text-sm md:text-base cursor-pointer">
                Explore Festivals & Events
              </button>
            </div>
          </div>
        </div>
      ),
    },
    customization: {
      title: 'Customization',
      color: 'pink',
      description: 'Personalize your travel experience',
      fullContent: (
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Travel Your Way</h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              We remember your preferences so you spend less time searching and more time exploring. Personalize every aspect of your travel experience with intelligent recommendations tailored to your unique interests and requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Customization Features</h2>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {[
                { title: 'Preferred Destinations', desc: 'Save your bucket list spots and get alerts on price drops automatically' },
                { title: 'Favorite Airlines', desc: 'Set preferred carriers, cabin class, and unlock exclusive airline deals' },
                { title: 'Budget Alerts', desc: 'Get notified when flights to dream cities drop below your budget threshold' },
                { title: 'Travel Style', desc: 'Select from Adventure, Luxury, Cultural, Beach, or Wellness trip preferences' },
                { title: 'Smart Recommendations', desc: 'AI suggests destinations based on your preferences, history, and interests' },
                { title: 'Special Preferences', desc: 'Configure dietary needs, accessibility requirements, and pet-friendly options' },
              ].map((item, idx) => (
                <div key={idx} className="bg-gradient-to-br from-pink-50 via-white to-rose-50 border border-pink-200 p-5 md:p-8 rounded-xl md:rounded-2xl hover:shadow-lg transition-all">
                  <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                    <span className="text-pink-600 font-bold text-lg md:text-2xl flex-shrink-0">✓</span>
                    <h4 className="font-bold text-base md:text-lg text-gray-900">{item.title}</h4>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-sm md:text-base">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid md:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-12">
            <div className="bg-white border border-gray-200 p-5 md:p-8 rounded-xl md:rounded-2xl text-center hover:shadow-md transition-all">
              <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">1000+</div>
              <p className="text-gray-600 font-semibold text-sm md:text-base">Customization Options</p>
              <p className="text-gray-500 text-xs md:text-sm mt-2">Tailor every aspect of your travel preferences</p>
            </div>
            <div className="bg-white border border-gray-200 p-5 md:p-8 rounded-xl md:rounded-2xl text-center hover:shadow-md transition-all">
              <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">AI-Powered</div>
              <p className="text-gray-600 font-semibold text-sm md:text-base">Smart Recommendations</p>
              <p className="text-gray-500 text-xs md:text-sm mt-2">Machine learning adapts to your patterns</p>
            </div>
            <div className="bg-white border border-gray-200 p-5 md:p-8 rounded-xl md:rounded-2xl text-center hover:shadow-md transition-all">
              <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">Real-Time</div>
              <p className="text-gray-600 font-semibold text-sm md:text-base">Personalized Alerts</p>
              <p className="text-gray-500 text-xs md:text-sm mt-2">Updates based on your preferences instantly</p>
            </div>
          </div>

          <section className="bg-gradient-to-r from-pink-600 to-rose-600 rounded-xl md:rounded-2xl p-6 md:p-10 text-white mt-10 md:mt-12">
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Get Started with Customization</h3>
            <ul className="space-y-3 mb-6 md:mb-8">
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Complete your profile with all preferences to unlock personalized deals</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Enable notifications to receive alerts for flights and events matching your criteria</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lg md:text-2xl flex-shrink-0">▸</span>
                <span className="text-sm md:text-base">Review and update preferences regularly for the best recommendations</span>
              </li>
            </ul>
            <button 
              onClick={() => navigate('/customize-profile')}
              className="w-full md:w-auto bg-white text-pink-600 font-bold py-3 px-6 md:px-8 rounded-lg hover:bg-gray-100 transition-all text-sm md:text-base cursor-pointer">
              Customize My Profile Now
            </button>
          </section>
        </div>
      ),
    },
  };

  const service = services[serviceId];

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Service not found</h2>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const colorMap = {
    blue: 'from-blue-700 via-blue-600 to-cyan-600',
    amber: 'from-amber-700 via-amber-600 to-orange-600',
    purple: 'from-purple-700 via-purple-600 to-pink-600',
    pink: 'from-pink-700 via-pink-600 to-rose-600',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`bg-gradient-to-r ${colorMap[service.color]} text-white pt-8 md:pt-12 pb-12 md:pb-16 px-4`}>
        <div className="max-w-6xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="mb-6 text-white/80 hover:text-white flex items-center gap-2 font-semibold transition-all text-sm md:text-base"
          >
            ← Back to Home
          </button>
          <div className="space-y-3 md:space-y-4">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">{service.title}</h1>
            <p className="text-base md:text-xl text-white/90 max-w-2xl">{service.description}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8 md:py-16">
        {service.fullContent}
      </div>

      <Footer />
    </div>
  );
};

export default ServiceDetailsPage;
