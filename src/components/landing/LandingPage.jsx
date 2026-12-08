import HeroSection from '../components/landing/HeroSection';
import HowItWorks from '../components/landing/HowItWorks';
import SupportAmounts from '../components/landing/SupportAmounts';
import FeatureGrid from '../components/landing/FeatureGrid';
import FinalCTA from '../components/landing/FinalCTA';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import '../styles/landing.css';

export default function LandingPage() {
  return (
    <div className="landing">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <SupportAmounts />
        <FeatureGrid />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
