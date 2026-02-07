import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <main id="projects">
        <Projects />
      </main>
      <Skills />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}
