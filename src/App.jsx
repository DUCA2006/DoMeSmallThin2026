import HeroSection from './HeroSection';
import HowItWorks from './HowItWorks';
import SupportAmounts from './SupportAmounts';
import FeatureGrid from './FeatureGrid';
import FinalCTA from './FinalCTA';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import '../../styles/landing.css';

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
