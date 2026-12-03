import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LenisProvider } from './context/LenisContext';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Athletics } from './components/Athletics';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { useLenis } from './context/LenisContext';
import './index.css';

function PortfolioContent() {
  const lenis = useLenis();
  const [hasLoaded, setHasLoaded] = useState(false);
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleLoadingComplete = () => {
    setShowLoading(false);
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  };

  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main id="main-content" className="relative">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Athletics />
        <Process />
        <Contact />
      </main>
      <Footer />
      <CustomCursor />

      <AnimatePresence mode="wait">
        {showLoading && (
          <LoadingScreen
            isLoading={!hasLoaded}
            onComplete={handleLoadingComplete}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function App() {
  return (
    <LenisProvider>
      <PortfolioContent />
    </LenisProvider>
  );
}

export default App;