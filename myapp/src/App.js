import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import ProtectedRoute from './components/ProtectedRoute';

// Import pages
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import HotelsPage from './pages/HotelsPage';
import FlightsPage from './pages/FlightsPage';
import BookingsPage from './pages/BookingsPage';
import MyBookingsPage from './pages/MyBookingsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import IPConfigPage from './pages/IPConfigPage';
import ServiceDetailsPage from './pages/ServiceDetailsPage';
import FestivalsPage from './pages/FestivalsPage';
import ProfileCustomizationPage from './pages/ProfileCustomizationPage';

// Import footer pages
import AboutUsPage from './pages/AboutUsPage';
import CareersPage from './pages/CareersPage';
import BlogPage from './pages/BlogPage';
import PressPage from './pages/PressPage';
import HelpCenterPage from './pages/HelpCenterPage';
import ContactUsPage from './pages/ContactUsPage';
import FAQPage from './pages/FAQPage';
import CommunityPage from './pages/CommunityPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import AccessibilityPage from './pages/AccessibilityPage';

function App() {
  return (
    <Router future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <div className="font-poppins bg-gray-50 min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/destinations" element={<ProtectedRoute element={<PageTransition><DestinationsPage /></PageTransition>} />} />
          <Route path="/hotels" element={<ProtectedRoute element={<PageTransition><HotelsPage /></PageTransition>} />} />
          <Route path="/flights" element={<ProtectedRoute element={<PageTransition><FlightsPage /></PageTransition>} />} />
          <Route path="/bookings" element={<ProtectedRoute element={<PageTransition><MyBookingsPage /></PageTransition>} />} />
          <Route path="/ipconfig" element={<ProtectedRoute element={<PageTransition><IPConfigPage /></PageTransition>} />} />
          <Route path="/service-details/:serviceId" element={<PageTransition><ServiceDetailsPage /></PageTransition>} />
          <Route path="/booking-confirmation" element={<PageTransition><BookingConfirmationPage /></PageTransition>} />
          <Route path="/login" element={<PageTransition><LoginPage /></PageTransition>} />
          <Route path="/register" element={<PageTransition><RegisterPage /></PageTransition>} />
          <Route path="/festivals" element={<PageTransition><FestivalsPage /></PageTransition>} />
          <Route path="/customize-profile" element={<PageTransition><ProfileCustomizationPage /></PageTransition>} />
          
          {/* Footer Pages - Company */}
          <Route path="/about-us" element={<PageTransition><AboutUsPage /></PageTransition>} />
          <Route path="/careers" element={<PageTransition><CareersPage /></PageTransition>} />
          <Route path="/blog" element={<PageTransition><BlogPage /></PageTransition>} />
          <Route path="/press" element={<PageTransition><PressPage /></PageTransition>} />
          
          {/* Footer Pages - Support */}
          <Route path="/help-center" element={<PageTransition><HelpCenterPage /></PageTransition>} />
          <Route path="/contact-us" element={<PageTransition><ContactUsPage /></PageTransition>} />
          <Route path="/faq" element={<PageTransition><FAQPage /></PageTransition>} />
          <Route path="/community" element={<PageTransition><CommunityPage /></PageTransition>} />
          
          {/* Footer Pages - Legal */}
          <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicyPage /></PageTransition>} />
          <Route path="/terms-of-service" element={<PageTransition><TermsOfServicePage /></PageTransition>} />
          <Route path="/cookie-policy" element={<PageTransition><CookiePolicyPage /></PageTransition>} />
          <Route path="/accessibility" element={<PageTransition><AccessibilityPage /></PageTransition>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
