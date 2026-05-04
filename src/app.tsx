import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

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

const App = () => {
  const [showPortfolio, setShowPortfolio] = useState(false);

  return (
    <BrowserRouter>
      {/* Landing page — shown first, unmounts after enter */}
      <LandingPage onEnter={() => setShowPortfolio(true)} />

      {/* Main portfolio — revealed after landing wipe */}
      <AnimatePresence>
        {showPortfolio && (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative z-0 bg-primary overflow-x-hidden"
          >
            {/* Global background animation — runs across entire portfolio */}
            <BackgroundAnimation />

            {/* Global stars background */}
            <div className="fixed inset-0 z-[0] pointer-events-none">
              <StarsCanvas />
            </div>

            {/* Navbar */}
            <Navbar />

            {/* Hero Section */}
            <div className="relative bg-hero-pattern bg-cover bg-no-repeat bg-center">
              <Hero />
            </div>

            {/* About & Tech */}
            <About />
            <Tech />

            {/* Experience */}
            <Experience />

            {/* Projects */}
            <Works />

            {/* Certifications */}
            <Certifications />

            {/* Contact */}
            <div className="relative z-0">
              <Contact />
            </div>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </BrowserRouter>
  );
};

export default App;