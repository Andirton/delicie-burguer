import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Testimonials } from './components/Testimonials';
import { Location } from './components/Location';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream font-body selection:bg-mustard selection:text-chocolate">
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  );
};

export default App;