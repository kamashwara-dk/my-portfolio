import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { motion } from "framer-motion";

import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Works,
  Certifications,
  StarsCanvas,
} from "./components";
import Footer from "./components/Footer";
import BackgroundAnimation from "./components/BackgroundAnimation";
import LandingPage from "./components/LandingPage";
import PageTransition from "./components/PageTransition";

const App = () => {
  const [landingActive, setLandingActive] = useState(true);
  const [portfolioRevealed, setPortfolioRevealed] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    if (!landingActive) {
      document.body.classList.remove("landing-active");
    }
  }, [landingActive]);

  const handleReveal = () => {
    setPortfolioRevealed(true);
    setTransitioning(true);
  };

  const handleTransitionComplete = () => {
    setLandingActive(false);
    setTimeout(() => setTransitioning(false), 120);
  };

  return (
    <BrowserRouter>
      <PageTransition active={transitioning} />

      {landingActive && (
        <LandingPage
          onReveal={handleReveal}
          onComplete={handleTransitionComplete}
        />
      )}

      <motion.div
        initial={false}
        animate={{
          opacity: portfolioRevealed ? 1 : 0,
          y: portfolioRevealed ? 0 : 28,
        }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
          delay: portfolioRevealed ? 0.18 : 0,
        }}
        className="relative z-0 bg-primary overflow-x-hidden max-w-[100vw]"
        aria-hidden={!portfolioRevealed}
      >
        <BackgroundAnimation />

        <div className="fixed inset-0 z-[0] pointer-events-none">
          <StarsCanvas />
        </div>

        <Navbar />

        <div className="relative bg-hero-pattern bg-cover bg-no-repeat bg-center">
          <Hero />
        </div>

        <About />
        <Tech />
        <Experience />
        <Works />
        <Certifications />

        <div className="relative z-0">
          <Contact />
        </div>

        <Footer />
      </motion.div>
    </BrowserRouter>
  );
};

export default App;