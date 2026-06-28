import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  // Shared state to pass the selected service or pricing tier down to the Contact/Booking form
  const [selectedService, setSelectedService] = useState('');

  // Handler to scroll to contact section and set the service
  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFreeQuoteClick = () => {
    setSelectedService('Standard Clean (Bi-Weekly)');
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-teal-500/30 selection:text-teal-900">
      {/* Sticky Navigation */}
      <Header onQuoteClick={handleFreeQuoteClick} />

      {/* Main Content Sections */}
      <main className="grow">
        {/* 2. Hero Section */}
        <Hero onBookNowClick={handleFreeQuoteClick} />

        {/* 3. Services Section */}
        <Services onSelectService={handleSelectService} />

        {/* 4. Why Choose Us Section (includes About Us integration) */}
        <WhyChooseUs />

        {/* 5. Testimonials Section */}
        <Testimonials />

        {/* 6. Pricing Section */}
        <Pricing onSelectPlan={handleSelectService} />

        {/* 7. Contact & Booking Section with state pre-fills */}
        <ContactForm selectedService={selectedService} />
      </main>

      {/* 8. Footer Section */}
      <Footer />
    </div>
  );
}
