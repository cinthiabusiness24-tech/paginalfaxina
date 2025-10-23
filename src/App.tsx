import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import ContentBlocks from './components/ContentBlocks';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBanner />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <ContentBlocks />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
