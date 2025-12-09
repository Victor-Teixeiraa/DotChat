import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MetricsSection from './components/MetricsSection';
import SolutionsSection from './components/SolutionsSection';
import SegmentsSection from './components/SegmentsSection';
import BenefitsSection from './components/BenefitsSection';
import IntegrationsSection from './components/IntegrationsSection';
import FeaturesSection from './components/FeaturesSection';
import PlansSection from './components/PlansSection';
import Footer from './components/Footer';
import './styles/global.css';
import './styles/animations.css';
import './utils/scrollReveal.js';

/**
 * Componente principal da aplicação DotChat Landing Page
 * Organiza todas as seções da landing page na ordem correta
 */
function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <MetricsSection />
        <SolutionsSection />
        <SegmentsSection />
        <BenefitsSection />
        <IntegrationsSection />
        <FeaturesSection />
        <PlansSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
