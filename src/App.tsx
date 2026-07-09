import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-300 selection:bg-red-600 selection:text-white relative overflow-x-hidden">
      {/* Background glow accents for that premium cyber-garage vibe */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[1200px] left-0 w-96 h-96 bg-red-600/5 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* Components layout */}
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
