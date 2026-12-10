import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#FAFAF9] text-[#1C1917] dark:bg-[#0F1115] dark:text-[#E7E5E4]">
      <Navbar />
      <main className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Hero />
        <About />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <Footer />
      </div>
    </div>
  );
}

export default App;
