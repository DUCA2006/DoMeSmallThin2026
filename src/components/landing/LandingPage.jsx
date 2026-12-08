import HeroSection from './HeroSection.jsx';
import HowItWorks from './HowItWorks.jsx';
import SupportAmounts from './SupportAmounts.jsx';
import FeatureGrid from './FeatureGrid.jsx';
import FinalCTA from './FinalCTA.jsx';

import Navbar from '../layout/Navbar.jsx';
import Footer from '../layout/Footer.jsx';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <SupportAmounts />
        <FeatureGrid />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
