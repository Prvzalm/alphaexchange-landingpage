import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SecuritySection from "./components/SecuritySection";
import FeaturesSection from "./components/FeaturesSection";
import VaultSection from "./components/VaultSection";
import SupportSection from "./components/SupportSection";
import HowItWorksSection from "./components/HowItWorksSection";
import Testimonials from "./components/Testimonials";
import NewsSection from "./components/NewsSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <SecuritySection />
      <FeaturesSection />
      <VaultSection />
      <SupportSection />
      <HowItWorksSection />
      <Testimonials />
      <NewsSection />
      <Footer />
    </>
  );
}

export default App;
