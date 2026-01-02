import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Philosophy from './components/Philosophy';
import AnalyticsDemo from './components/AnalyticsDemo';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-dai-black text-dai-text selection:bg-dai-blue selection:text-dai-black">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Philosophy />
        <AnalyticsDemo />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;