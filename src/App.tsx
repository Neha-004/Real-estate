
import { Navbar } from './components/Navbar';
import { BackToTopButton } from './components/BackToTopButton';
import { Hero } from './components/Hero';
import { SearchBar } from './components/SearchBar';
import { FeaturedListings } from './components/FeaturedListings';
import { MarketSnapshot } from './components/MarketSnapshot';
import { ValueProps } from './components/ValueProps';
import { AgentProfile } from './components/AgentProfile';
import { ConversionFunnels } from './components/ConversionFunnels';
import { Testimonials } from './components/Testimonials';
import { NeighborhoodGuides } from './components/NeighborhoodGuides';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyContact } from './components/StickyContact';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <div id="buy">
        <SearchBar />
        <FeaturedListings />
      </div>
      <div id="sell">
        <ValueProps />
        <AgentProfile />
      </div>
      <div id="rentals">
        <ConversionFunnels />
      </div>
      <div id="mortgage">
        <MarketSnapshot />
      </div>
      <div id="about">
        <Testimonials />
        <NeighborhoodGuides />
      </div>
      <div id="contact">
        <FAQ />
        <FinalCTA />
        <Footer />
        <StickyContact />
      </div>
      <BackToTopButton />
    </div>
  );
}

export default App;
