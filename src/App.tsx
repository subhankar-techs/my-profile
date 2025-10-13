import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import SuccessPopup from './components/SuccessPopup';
import Footer from './components/Footer';
import { ContactForm } from './types';

function App() {
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleContactSubmit = (data: ContactForm) => {
    console.log('Contact form submitted:', data);
    setShowSuccessPopup(true);
    
    // Auto-close popup after 3 seconds
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 3000);
  };

  const handleClosePopup = () => {
    setShowSuccessPopup(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <About />
      <Contact onSubmit={handleContactSubmit} />
      <Footer />
      <SuccessPopup isVisible={showSuccessPopup} onClose={handleClosePopup} />
    </div>
  );
}

export default App;