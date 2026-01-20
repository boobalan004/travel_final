import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const FestivalsPage = () => {
  const navigate = useNavigate();
  const [selectedCountry, setSelectedCountry] = useState(null);

  const countries = [
    {
      id: 1,
      name: 'India',
      festivals: [
        { name: 'Diwali', month: 'October-November', description: 'Festival of lights celebrating the victory of light over darkness' },
        { name: 'Holi', month: 'March', description: 'Festival of colors marking the arrival of spring' },
        { name: 'Navratri', month: 'September-October', description: 'Nine nights of celebration honoring the goddess Durga' },
      ]
    },
    {
      id: 2,
      name: 'Spain',
      festivals: [
        { name: 'La Tomatina', month: 'August', description: 'World\'s biggest tomato food fight festival' },
        { name: 'Running of the Bulls', month: 'July', description: 'Famous bull-running festival in Pamplona' },
        { name: 'Feria de Abril', month: 'April-May', description: 'Colorful week-long celebration in Seville' },
      ]
    },
    {
      id: 3,
      name: 'Japan',
      festivals: [
        { name: 'Hanami (Cherry Blossom)', month: 'March-April', description: 'Celebration of blooming cherry blossoms' },
        { name: 'Gion Matsuri', month: 'July', description: 'Month-long festival featuring traditional processions' },
        { name: 'Obon', month: 'August', description: 'Festival honoring deceased ancestors' },
      ]
    },
    {
      id: 4,
      name: 'Thailand',
      festivals: [
        { name: 'Songkran', month: 'April', description: 'Thai New Year with water splashing celebrations' },
        { name: 'Loy Krathong', month: 'November', description: 'Festival of lights on water with floating lanterns' },
        { name: 'Yi Peng', month: 'November', description: 'Lantern festival in Chiang Mai' },
      ]
    },
    {
      id: 5,
      name: 'Brazil',
      festivals: [
        { name: 'Carnival', month: 'February-March', description: 'World\'s largest carnival with samba parades' },
        { name: 'Festa Junina', month: 'June', description: 'June parties celebrating Saint Anthony and Saint John' },
        { name: 'Círio de Nazaré', month: 'October', description: 'Religious festival in Belém' },
      ]
    },
    {
      id: 6,
      name: 'Germany',
      festivals: [
        { name: 'Oktoberfest', month: 'September-October', description: 'World\'s largest beer festival in Munich' },
        { name: 'Christmas Markets', month: 'December', description: 'Traditional holiday markets across the country' },
        { name: 'Carnival', month: 'February-March', description: 'Pre-Lenten celebration with parades and parties' },
      ]
    },
    {
      id: 7,
      name: 'Greece',
      festivals: [
        { name: 'Athens Festival', month: 'June-August', description: 'Theater and music performances in ancient venues' },
        { name: 'Epidaurus Festival', month: 'July-August', description: 'Drama festival in ancient amphitheater' },
        { name: 'Patras Carnival', month: 'February-March', description: 'Colorful pre-Lenten celebration' },
      ]
    },
    {
      id: 8,
      name: 'Mexico',
      festivals: [
        { name: 'Day of the Dead', month: 'November', description: 'Colorful celebration honoring deceased loved ones' },
        { name: 'Guelaguetza', month: 'July', description: 'Indigenous cultural festival in Oaxaca' },
        { name: 'Las Posadas', month: 'December', description: 'Nine-day celebration before Christmas' },
      ]
    },
    {
      id: 9,
      name: 'Egypt',
      festivals: [
        { name: 'Cairo International Film Festival', month: 'November-December', description: 'Prestigious film festival' },
        { name: 'Abu Simbel Festival', month: 'February & October', description: 'Ancient temple sun alignment festival' },
        { name: 'Luxor Festival', month: 'November', description: 'Cultural festival in ancient Luxor' },
      ]
    },
    {
      id: 10,
      name: 'Italy',
      festivals: [
        { name: 'Venice Carnival', month: 'February-March', description: 'Historic carnival with elaborate masks' },
        { name: 'Siena Palio', month: 'July & August', description: 'Famous horse race and festival' },
        { name: 'Verona Opera Festival', month: 'June-September', description: 'Opera performances in Roman amphitheater' },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Festivals & Events</h1>
            <p className="text-gray-600 text-lg">
              Discover world-class festivals and celebrations from 10 amazing countries. Click on any country to explore its unique festivals.
            </p>
          </div>

          {!selectedCountry ? (
            // Countries Grid
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {countries.map((country) => (
                <div
                  key={country.id}
                  onClick={() => setSelectedCountry(country)}
                  className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-xl transition-all hover:scale-105 transform duration-300"
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">{country.name}</h2>
                  <p className="text-gray-600 mb-4">
                    {country.festivals.length} major festivals throughout the year
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {country.festivals.slice(0, 2).map((festival, idx) => (
                      <span
                        key={idx}
                        className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                      >
                        {festival.name}
                      </span>
                    ))}
                    {country.festivals.length > 2 && (
                      <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        +{country.festivals.length - 2} more
                      </span>
                    )}
                  </div>
                  <div className="mt-4 text-blue-600 font-semibold hover:text-blue-700">
                    Explore →
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Country Details
            <div>
              <button
                onClick={() => setSelectedCountry(null)}
                className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                ← Back to Countries
              </button>
              
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">{selectedCountry.name} Festivals</h1>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {selectedCountry.festivals.map((festival, idx) => (
                    <div
                      key={idx}
                      className="border-l-4 border-blue-600 bg-blue-50 p-6 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{festival.name}</h3>
                      <p className="text-sm font-semibold text-blue-600 mb-3">📅 {festival.month}</p>
                      <p className="text-gray-700">{festival.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 p-6 bg-gray-100 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Ready to Book Your Festival Trip?</h3>
                  <p className="text-gray-700 mb-4">
                    Plan your journey to {selectedCountry.name} and experience these amazing festivals first-hand.
                  </p>
                  <button
                    onClick={() => navigate('/flights')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Book Flights to {selectedCountry.name}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FestivalsPage;
