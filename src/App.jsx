import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveMap from './components/InteractiveMap';
import StorySection from './components/StorySection';
import ItineraryBuilder from './components/ItineraryBuilder';
import EcoCalculator from './components/EcoCalculator';
import ImpactSection from './components/ImpactSection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

function App() {
  return (
    <div className="bg-bg-base min-h-screen w-full overflow-x-hidden relative">
      <div className="noise-overlay" aria-hidden="true"></div>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <InteractiveMap />
        <StorySection />
        <ItineraryBuilder />
        <EcoCalculator />
        <ImpactSection />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;
