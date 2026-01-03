import React from 'react';
import FloatingShapes from './components/FloatingShapes';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden selection:bg-cyan-500/30">
      
      {/* Background Layer with Cartoon Code */}
      <FloatingShapes />
      
      {/* Top Branding Header */}
      <Header />
      
      {/* Main Content */}
      <main className="relative z-10 flex flex-col gap-10 md:gap-20 pb-32">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      
      {/* Bottom Navigation Dock - Placed last to ensure top stacking */}
      <Navbar />
    </div>
  );
};

export default App;