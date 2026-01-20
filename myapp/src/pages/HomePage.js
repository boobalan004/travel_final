import React, { useRef } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import TopDestinations from '../components/TopDestinations';
import BookTrip from '../components/BookTrip';
import Partners from '../components/Partners';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const HomePage = () => {
  const destinationsRef = useRef(null);

  const scrollToDestinations = () => {
    if (destinationsRef.current) {
      destinationsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <Hero onExploreClick={scrollToDestinations} />
      <Services />
      <div ref={destinationsRef}>
        <TopDestinations />
      </div>
      <BookTrip />
      <Partners />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default HomePage;
