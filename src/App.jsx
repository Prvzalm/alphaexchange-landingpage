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
import TryCryptoWalletSection from "./components/TryCryptoWalletSection";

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
      <TryCryptoWalletSection />
      <Testimonials />
      <NewsSection />
      <Footer />
    </>
  );
}

export default App;
