import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, ScanFace, Cpu, Layers, GitBranch, Radio } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { id: 'hero', label: 'Home', icon: Command },
  { id: 'about', label: 'About', icon: ScanFace },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'experience', label: 'Journey', icon: GitBranch },
  { id: 'contact', label: 'Contact', icon: Radio },
];

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  // Ref to prevent scroll listener from interfering during click-based navigation
  const isManualScroll = useRef(false);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    isManualScroll.current = true;
    
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -50; 
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      
      // Unlock scroll listener after animation completes (approx 800ms)
      setTimeout(() => {
        isManualScroll.current = false;
      }, 800);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Skip updates if user just clicked a button
      if (isManualScroll.current) return;

      const scrollPosition = window.scrollY + window.innerHeight * 0.4;
      
      // Default to hero if at very top
      if (window.scrollY < 100) {
        if (activeSection !== 'hero') setActiveSection('hero');
        return;
      }

      let current = activeSection;
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
            const { offsetTop, offsetHeight } = element;
            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                current = item.id;
                break; 
            }
        }
      }
      
      if (current !== activeSection) {
          setActiveSection(current);
      }
    };

    let ticking = false;
    const onScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeSection]);

  return (
    <div className="fixed bottom-6 left-0 right-0 z-[100] flex justify-center pointer-events-none">
        <motion.nav 
            className="pointer-events-auto flex items-center gap-2 p-2 rounded-full border border-white/5 bg-slate-900/80 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 20 }}
            whileHover={{ scale: 1.02 }}
        >
            {navItems.map((item) => {
                const isActive = activeSection === item.id;
                
                return (
                    <motion.button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        layout
                        // Using classes for width instead of 'style' width to help browser layout engine
                        className={`relative flex items-center justify-center rounded-full h-11 transition-all duration-300 outline-none select-none ${
                            isActive ? 'pl-4 pr-5' : 'w-11 hover:bg-white/5'
                        }`}
                        style={{ WebkitTapHighlightColor: "transparent" }}
                        transition={{
                            type: "spring",
                            stiffness: 500, // Very snappy
                            damping: 30,    // No wobble
                            mass: 0.5       // Lightweight feel
                        }}
                    >
                        {/* Active Pill Background */}
                        {isActive && (
                            <motion.div
                                layoutId="active-pill"
                                className="absolute inset-0 bg-gradient-to-tr from-cyan-600 to-cyan-500 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                                transition={{ 
                                    type: "spring", 
                                    stiffness: 500, 
                                    damping: 30,
                                    mass: 0.5 
                                }}
                            />
                        )}
                        
                        {/* Subtle Glow on Hover (if not active) */}
                        {!isActive && (
                            <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 bg-white/5 transition-opacity duration-300" />
                        )}

                        {/* Content Container */}
                        <div className={`relative z-10 flex items-center gap-2 ${isActive ? 'text-white' : 'text-slate-400 hover:text-cyan-200'}`}>
                            <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} className="shrink-0" />
                            
                            <AnimatePresence mode="popLayout">
                                {isActive && (
                                    <motion.span
                                        initial={{ width: 0, opacity: 0, x: -5 }}
                                        animate={{ width: "auto", opacity: 1, x: 0 }}
                                        exit={{ width: 0, opacity: 0, x: -5 }}
                                        transition={{ 
                                            type: "spring", 
                                            stiffness: 400, 
                                            damping: 30 
                                        }}
                                        className="font-bold text-sm whitespace-nowrap overflow-hidden font-sci-fi tracking-wide"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.button>
                );
            })}
        </motion.nav>
    </div>
  );
};

export default Navbar;