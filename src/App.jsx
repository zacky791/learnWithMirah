import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TeachingHighlights from './components/TeachingHighlights';
import Subjects from './components/Subjects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TeachingHighlights />
        <div className="bottom-band">
          <div className="container bottom-grid">
            <Subjects />
            <Testimonials />
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
