import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, Variants } from 'framer-motion';
import { Terminal, Cpu, Database, Globe, Server, Code2, MousePointerClick, X, Coffee, Music, Zap, Sparkles, BrainCircuit, Glasses } from 'lucide-react';

// --- NEW COMPONENT: Floating AI Orb Companion ---
const FloatingAiOrb = () => {
    return (
        <motion.div
            className="absolute top-10 right-0 md:-right-10 z-40 pointer-events-none"
            animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
            {/* Holographic Tether */}
            <motion.div 
                className="absolute top-1/2 left-[-40px] w-[40px] h-[1px] bg-cyan-500/30"
                style={{ transformOrigin: "right center" }}
                animate={{ scaleX: [0.8, 1.2, 0.8], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 2, repeat: Infinity }}
            />

            {/* The Orb Body */}
            <div className="relative w-16 h-16">
                {/* Outer Ring */}
                <motion.div 
                    className="absolute inset-0 border-2 border-dashed border-cyan-500/40 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                    className="absolute inset-1 border border-cyan-400/20 rounded-full"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Core */}
                <div className="absolute inset-3 bg-slate-900 rounded-full border border-cyan-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                    {/* The Eye */}
                    <motion.div 
                        className="w-8 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"
                        animate={{ scaleY: [1, 0.2, 1, 1, 1] }}
                        transition={{ duration: 3, repeat: Infinity, times: [0, 0.1, 0.2, 0.5, 1] }}
                    />
                </div>
            </div>

            {/* Chat Bubble */}
            <motion.div 
                className="absolute -top-8 -left-8 bg-slate-800/90 px-2 py-1 rounded-lg border border-cyan-500/30 text-[8px] text-cyan-300 font-mono whitespace-nowrap"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 1, 0], scale: [0, 1, 1, 0] }}
                transition={{ duration: 4, repeat: Infinity, repeatDelay: 5 }}
            >
                OPTIMIZING...
            </motion.div>
        </motion.div>
    );
};

// --- COMPONENT 1: THE IMMERSIVE DESK (Animated Character) ---
const ImmersiveDesk = () => {
  const [isDrinkingCoffee, setIsDrinkingCoffee] = useState(false);
  const [hackerMode, setHackerMode] = useState(false);
  const containerRef = useRef(null);

  // Parallax Effect for the Desk
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const handleCoffeeClick = () => {
    setIsDrinkingCoffee(true);
    setTimeout(() => setIsDrinkingCoffee(false), 2000);
  };

  return (
    <div ref={containerRef} className="relative w-full h-[320px] md:h-[400px] flex items-center justify-center perspective-1000">
      <motion.div 
        style={{ y }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-[300px] md:w-[450px] aspect-square"
      >
        {/* NEW: AI Companion */}
        <FloatingAiOrb />

        {/* Floor Glow & Holographic Base */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-cyan-500/20 blur-[60px] rounded-full"></div>
        <motion.div 
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] h-[90%] border border-cyan-500/10 rounded-full"
            style={{ transform: "rotateX(70deg)" }}
            animate={{ rotateZ: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-500/50 rounded-full shadow-[0_0_10px_#22d3ee]"></div>
        </motion.div>

        {/* --- THE DESK SETUP --- */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[90%] h-4 bg-slate-800 rounded-lg shadow-2xl z-20 border-t border-slate-700">
             {/* Desk Surface Reflection */}
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent opacity-50"></div>
        </div>

        {/* --- PC TOWER --- */}
        <div className="absolute bottom-28 right-4 w-16 h-32 bg-slate-900 rounded-lg border border-slate-700 shadow-xl z-10 flex flex-col items-center py-2 overflow-hidden">
             {/* RGB Fans */}
             <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 rounded-full border-2 border-dashed border-cyan-500/50 mb-2 opacity-80"
             />
             <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 rounded-full border-2 border-dashed border-purple-500/50 opacity-80"
             />
             {/* Front Glow */}
             <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent pointer-events-none"></div>
        </div>

        {/* --- MONITOR 1 (Main Horizontal) --- */}
        <motion.div 
            className="absolute bottom-32 left-1/2 -translate-x-1/2 w-48 md:w-56 h-32 bg-slate-900 rounded-lg border-4 border-slate-800 z-10 shadow-[0_0_30px_rgba(6,182,212,0.15)] overflow-hidden"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
        >
            {/* Screen Content - Scrolling Code */}
            <div className={`w-full h-full p-2 flex flex-col gap-1.5 opacity-90 transition-colors duration-500 ${hackerMode ? 'bg-black' : 'bg-[#0d1117]'}`}>
                {/* Hacker Mode Matrix Rain (Simplified) */}
                {hackerMode ? (
                    <div className="text-green-500 font-mono text-[8px] leading-none overflow-hidden h-full">
                        {Array.from({length: 40}).map((_, i) => (
                            <div key={i}>{Math.random().toString(2).substring(2)}</div>
                        ))}
                    </div>
                ) : (
                    <>
                    {[...Array(6)].map((_, i) => (
                        <motion.div 
                            key={i}
                            className="h-2 rounded-full bg-slate-700/50"
                            style={{ width: `${Math.random() * 60 + 30}%` }}
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                        />
                    ))}
                    {/* Active Window Pop */}
                    <motion.div 
                        className="mt-2 w-full h-12 bg-slate-800/80 rounded border border-cyan-500/30 p-1 flex items-center justify-center"
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    >
                        <div className="text-[6px] text-cyan-400 font-mono">COMPILING...</div>
                    </motion.div>
                    </>
                )}
            </div>
            {/* Stand */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4 h-6 bg-slate-800"></div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-slate-700 rounded-full"></div>
        </motion.div>

        {/* --- MONITOR 2 (Vertical Left) --- */}
        <motion.div 
            className="absolute bottom-32 left-4 md:left-8 w-16 md:w-20 h-32 md:h-40 bg-slate-900 rounded-lg border-4 border-slate-800 z-10 shadow-lg transform -rotate-6 overflow-hidden"
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
        >
             <div className="w-full h-full bg-[#1e1e1e] p-1.5 flex flex-col gap-1">
                 <div className="w-full h-1 bg-green-500/50 rounded-full mb-1"></div>
                 {[...Array(12)].map((_, i) => (
                    <div key={i} className="flex gap-1">
                        <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                        <div className="h-1 bg-slate-600 rounded-full" style={{ width: `${Math.random() * 80}%` }}></div>
                    </div>
                 ))}
             </div>
        </motion.div>

        {/* --- THE CHARACTER --- */}
        <div 
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 cursor-pointer group"
            onClick={() => setHackerMode(!hackerMode)}
        >
            {/* Tooltip */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-black/80 text-green-400 text-[10px] px-2 py-1 rounded border border-green-500 transition-opacity pointer-events-none whitespace-nowrap">
                {hackerMode ? "Disable Matrix Mode" : "Enable Hacker Mode"}
            </div>

            {/* Body */}
            <div className="w-20 h-24 bg-slate-700 rounded-t-3xl relative overflow-hidden shadow-inner transition-colors duration-300">
                 <div className={`absolute inset-x-0 top-0 h-full bg-gradient-to-b ${hackerMode ? 'from-black to-slate-900' : 'from-slate-600 to-slate-800'}`}></div>
                 {/* Hoodie Logo */}
                 <div className="absolute top-8 left-1/2 -translate-x-1/2 text-cyan-500 opacity-50">
                    <Code2 size={24} />
                 </div>
            </div>
            
            {/* Head (Bobbing) */}
            <motion.div 
                className="absolute -top-16 left-1/2 -translate-x-1/2 w-16 h-18 bg-[#ffdbac] rounded-2xl z-40 shadow-md border-b-4 border-[#e0c095]"
                animate={{ y: [0, 2, 0], rotate: [0, 1, -1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            >
                {/* Hair */}
                <div className="absolute -top-2 -left-2 -right-2 h-10 bg-slate-900 rounded-t-xl rounded-b-md"></div>
                
                {/* Headphones */}
                <div className="absolute -left-2 top-3 w-4 h-10 bg-indigo-600 rounded-lg border-2 border-indigo-800"></div>
                <div className="absolute -right-2 top-3 w-4 h-10 bg-indigo-600 rounded-lg border-2 border-indigo-800"></div>
                <div className="absolute -top-3 left-0 right-0 h-4 border-t-4 border-indigo-600 rounded-t-full"></div>

                {/* Face */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-full flex justify-center gap-3">
                    {/* HACKER SUNGLASSES DROP */}
                    <AnimatePresence>
                        {hackerMode ? (
                             <motion.div 
                                initial={{ y: -50 }}
                                animate={{ y: 0 }}
                                exit={{ y: -50 }}
                                className="absolute top-0 z-50"
                             >
                                 <Glasses size={24} className="text-black fill-black" />
                             </motion.div>
                        ) : (
                            <div className="w-12 h-4 border-2 border-black rounded-sm flex items-center justify-between px-1 bg-white/20 backdrop-blur-sm">
                                <div className="w-1 h-1 bg-black rounded-full animate-blink"></div>
                                <div className="w-1 h-1 bg-black rounded-full animate-blink"></div>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Hands (Typing) */}
            <div className="absolute bottom-2 left-[-10px] w-28 flex justify-between z-50">
                 <motion.div 
                    className="w-8 h-8 bg-[#ffdbac] rounded-full border-2 border-[#e0c095]"
                    animate={{ y: [0, -6, 0], x: [0, 2, 0] }}
                    transition={{ duration: hackerMode ? 0.05 : 0.15, repeat: Infinity }} // Faster typing in hacker mode
                 />
                 <motion.div 
                    className="w-8 h-8 bg-[#ffdbac] rounded-full border-2 border-[#e0c095]"
                    animate={{ y: [0, -6, 0], x: [0, -2, 0] }}
                    transition={{ duration: hackerMode ? 0.05 : 0.15, repeat: Infinity, delay: 0.05 }}
                 />
            </div>
        </div>

        {/* --- FLOATING ELEMENTS --- */}
        {/* Coffee Cup - INTERACTIVE */}
        <motion.div 
            className="absolute bottom-16 left-12 md:left-24 z-20 cursor-pointer"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleCoffeeClick}
        >
             <Coffee size={24} className={`text-amber-600 transition-colors ${isDrinkingCoffee ? 'text-amber-400' : ''}`} />
             
             {/* Normal Steam */}
             {!isDrinkingCoffee && (
                <motion.div 
                    className="absolute -top-6 left-1 w-2 h-6 bg-white/20 blur-sm rounded-full"
                    animate={{ y: [-5, -15], opacity: [0, 0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
             )}

             {/* SUPER STEAM EXPLOSION */}
             <AnimatePresence>
                {isDrinkingCoffee && (
                    <>
                        <motion.div 
                            initial={{ y: 0, opacity: 1, scale: 1 }}
                            animate={{ y: -40, opacity: 0, scale: 2 }}
                            exit={{ opacity: 0 }}
                            className="absolute -top-4 left-0 text-[10px] font-bold text-amber-300 whitespace-nowrap"
                        >
                            CAFFEINE++
                        </motion.div>
                        {[...Array(5)].map((_, i) => (
                             <motion.div 
                                key={i}
                                className="absolute -top-2 left-2 w-2 h-2 bg-white rounded-full blur-sm"
                                initial={{ y: 0, x: 0 }}
                                animate={{ y: -50, x: (i - 2) * 10, opacity: 0 }}
                                transition={{ duration: 0.8 }}
                             />
                        ))}
                    </>
                )}
             </AnimatePresence>
        </motion.div>

        {/* Music Note */}
        <motion.div 
            className="absolute top-10 left-10 md:left-20 text-purple-400 z-10"
            animate={{ y: [-10, -30], x: [0, 10], opacity: [1, 0], rotate: [0, 20] }}
            transition={{ duration: 2, repeat: Infinity }}
        >
            <Music size={20} />
        </motion.div>

         {/* Idea Bulb */}
         <motion.div 
            className="absolute top-12 right-12 md:right-24 text-yellow-400 z-10"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
        >
            <Zap size={24} fill="currentColor" />
        </motion.div>

      </motion.div>
    </div>
  );
};


// --- COMPONENT 2: MOTIVATION IDE WINDOW ---
const MotivationTerminal = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-4xl mx-auto mt-8 mb-20 group"
        >
            <div className="relative rounded-xl overflow-hidden bg-[#1e1e1e] border border-slate-700 shadow-2xl">
                {/* Title Bar */}
                <div className="bg-[#2d2d2d] px-4 py-2 flex items-center gap-4 border-b border-black/20">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]"></div>
                        <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]"></div>
                    </div>
                    <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
                         <Terminal size={12} />
                         <span>motivation.ts</span>
                    </div>
                </div>

                {/* Code Content */}
                <div className="p-6 font-mono text-sm md:text-base leading-relaxed overflow-x-auto">
                    <div className="flex">
                        {/* Line Numbers */}
                        <div className="flex flex-col text-slate-600 text-right pr-4 select-none border-r border-slate-700 mr-4">
                            <span>1</span>
                            <span>2</span>
                            <span>3</span>
                            <span>4</span>
                            <span>5</span>
                            <span>6</span>
                        </div>
                        
                        {/* Syntax Highlighted Code */}
                        <div className="text-slate-300 w-full">
                            <div><span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = <span className="text-yellow-300">{"{"}</span></div>
                            <div className="pl-4">
                                <span className="text-sky-300">origin</span>: <span className="text-green-400">"Gamer"</span>,
                            </div>
                            <div className="pl-4">
                                <span className="text-sky-300">mission</span>: <span className="text-green-400">"Build interactive experiences"</span>,
                            </div>
                            <div className="pl-4">
                                <span className="text-sky-300">quote</span>: <span className="text-orange-300 italic">"I started coding to build games. Now I build websites that feel like games. Funny how that works."</span>
                            </div>
                            <div><span className="text-yellow-300">{"}"}</span>;</div>
                            
                            <div className="mt-2 text-slate-500">
                                <span className="text-purple-400">console</span>.<span className="text-blue-300">log</span>(<span className="text-blue-400">developer</span>.<span className="text-sky-300">quote</span>); <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="inline-block w-2 h-4 bg-cyan-500 align-middle ml-1"></motion.span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Glow Effect behind */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-xl -z-10 group-hover:opacity-100 opacity-50 transition-opacity duration-500"></div>
            </div>
        </motion.div>
    )
}


// --- COMPONENT 3: HOLOGRAPHIC CARD (Refined & Compact) ---
const HologramCard = ({ 
  icon: Icon, 
  title, 
  subtitle, 
  shortDesc, 
  detailedDesc,
  techStack,
  color,
  isOpen,
  onClick,
  variants
}: { 
  icon: any, 
  title: string, 
  subtitle: string, 
  shortDesc: string, 
  detailedDesc: string,
  techStack: string[],
  color: string,
  isOpen: boolean,
  onClick: () => void,
  variants: Variants
}) => {
  
  return (
        <motion.div
            layout
            variants={variants}
            className="relative z-10 h-full"
    >
            <div 
                onClick={onClick}
                className={`
                relative w-full bg-slate-900/90 backdrop-blur-xl 
                border rounded-xl overflow-hidden cursor-pointer group
                transition-all duration-300 ease-out min-h-[11rem]
                ${isOpen 
                        ? `border-${color}-500 shadow-[0_0_20px_rgba(var(--color),0.15)] scale-[1.02]` 
                        : `border-slate-800 hover:border-${color}-500/50 hover:shadow-[0_0_15px_rgba(var(--color),0.1)] hover:-translate-y-1`
                }
            `}
                role="button" 
                tabIndex={0} 
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
            >
        
        {/* Holographic Grid (Visible on Active/Hover) */}
        <div className={`absolute inset-0 bg-[linear-gradient(rgba(var(--color),0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(var(--color),0.05)_1px,transparent_1px)] bg-[size:10px_10px] opacity-0 ${isOpen ? 'opacity-100' : 'group-hover:opacity-50'} transition-opacity duration-500 pointer-events-none`}></div>
        
        {/* Scanning Beam */}
        <motion.div 
          className={`absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-${color}-500/10 to-transparent opacity-0 ${isOpen ? 'opacity-100' : 'group-hover:opacity-50'} z-0 pointer-events-none`}
          animate={{ top: ["-20%", "120%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
        />

        {/* COMPACT PADDING: p-3 */}
        <div className="p-3 relative z-10 flex flex-col h-full justify-between">
          {/* Header */}
          <div className="flex justify-between items-start mb-3">
             <div className="relative">
                <motion.div
                  animate={isOpen ? { rotateY: 180, backgroundColor: `var(--${color}-600)` } : { rotateY: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`w-10 h-10 rounded-lg bg-slate-950 border border-slate-700 flex items-center justify-center text-${color}-400 ${isOpen ? `bg-${color}-600 text-white border-${color}-400` : ''} shadow-lg transition-colors duration-300`}
                >
                    <Icon size={20} className={isOpen ? "rotate-180" : ""} />
                </motion.div>
             </div>
             
             {/* Toggle Indicator */}
             <div className={`flex items-center gap-1 text-[8px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded border transition-colors ${isOpen ? `border-${color}-500/50 bg-${color}-500/20 text-${color}-300` : `border-slate-800 bg-slate-950/50 text-slate-500`}`}>
                {isOpen ? <X size={8} /> : <MousePointerClick size={8} />}
             </div>
          </div>

          <div className="mb-1 flex-grow">
             <span className={`text-[9px] font-bold text-${color}-500 tracking-wider mb-0.5 block uppercase`}>{subtitle}</span>
             <h3 className={`text-sm font-bold font-sci-fi transition-colors leading-tight ${isOpen ? 'text-white' : 'text-slate-200'}`}>
                {title}
             </h3>
          </div>

          {/* Content Switcher */}
          <div className="relative mt-2">
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    <motion.div
                        key="short"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <p className="text-slate-400 text-xs leading-relaxed font-light line-clamp-2">
                            {shortDesc}
                        </p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="detailed"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <p className="text-slate-300 text-xs leading-relaxed border-l-2 border-${color}-500 pl-2 mb-3 font-medium">
                            {detailedDesc}
                        </p>
                        
                        {/* Tech Stack Badges */}
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/50">
                            {techStack.map((tech, i) => (
                                <span key={i} className={`text-[9px] font-bold px-1.5 py-0.5 rounded bg-${color}-500/10 text-${color}-300 border border-${color}-500/20`}>
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </motion.div>
  );
};


// --- MAIN ABOUT COMPONENT ---
const About: React.FC = () => {
  // State to track which card is expanded
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    setActiveCardIndex(prevIndex => (prevIndex === index ? null : index));
  };

  const staggerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 50, damping: 10 }
    }
  };

  const textVariants: Variants = {
      hidden: { opacity: 0, x: -20 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        
        {/* Intro Section with Character */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-8">
            <div className="lg:w-1/2">
                 <motion.h2 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-50px" }}
                    variants={textVariants}
                    className="text-4xl md:text-5xl font-bold mb-6 font-sci-fi"
                >
                    ABOUT <span className="text-cyan-500">ME</span>
                </motion.h2>
                
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false }}
                    variants={staggerVariants}
                >
                    {/* PROFESSIONAL BIO */}
                    <motion.p variants={textVariants} className="mb-6 text-slate-300 text-lg leading-relaxed font-light text-justify">
                        I am a <span className="text-cyan-400 font-bold">Software Engineer</span> with a strong focus on building scalable, well-structured software systems. I approach problem-solving with clarity and discipline, emphasizing clean architecture, efficient logic, and long-term maintainability.
                        <br /><br />
                        My experience spans full-stack web development, with a solid foundation in <span className="text-blue-400 font-bold">Java and Spring Boot</span> for backend systems, complemented by clean, responsive frontend interfaces. With strong proficiency in <span className="text-purple-400 font-bold">Data Structures and Algorithms</span>, I am able to analyze problems systematically and design solutions that are both reliable and performance-oriented.
                    </motion.p>

                    {/* CURRENTLY EXPLORING (New Growth Section) */}
                    <motion.div 
                        variants={textVariants}
                        className="mb-6 flex items-start gap-3 p-4 rounded-lg bg-emerald-950/20 border border-emerald-500/20 backdrop-blur-sm"
                    >
                        <div className="mt-0.5">
                            <Sparkles size={18} className="text-emerald-400" />
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Currently Exploring</h4>
                            <p className="text-sm text-emerald-100/80 leading-snug">Advanced system design concepts and scalable backend patterns.</p>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
            
            {/* The Animated Character & AI Pill */}
            <div className="lg:w-1/2 w-full flex flex-col items-center justify-end -mt-8 lg:-mt-16">
                <ImmersiveDesk />
                
                {/* AI INTEGRATION PILL - MOVED HERE */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 md:mt-0 relative z-30"
                >
                    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:border-cyan-400/60 transition-colors cursor-default group">
                        <div className="relative">
                            <BrainCircuit size={20} className="text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                            <motion.div 
                                className="absolute -inset-1 bg-cyan-400/20 rounded-full blur-sm"
                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />
                        </div>
                        
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-white font-sci-fi tracking-wider">AI-POWERED ENGINEER</span>
                                <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_5px_#22d3ee]"></span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono">Prototyping • Automation • Code Gen</span>
                        </div>
                    </div>
                    
                    {/* Decorative Connector Line to Desk */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-[1px] h-6 bg-gradient-to-t from-cyan-500/30 to-transparent"></div>
                </motion.div>
            </div>
        </div>

        {/* The Motivation Terminal */}
        <MotivationTerminal />

        {/* HOLOGRAPHIC CARD GRID - STAGGERED */}
        <motion.div 
            layout 
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch justify-center"
        >
          {/* Card 1: CORE */}
          <HologramCard 
            icon={Cpu}
            subtitle="CORE"
            title="DSA & Logic"
            shortDesc="Strong problem-solving using algorithms."
            detailedDesc="Applying Data Structures, Algorithms, and quantitative aptitude to solve complex problems efficiently, optimize logic, and reason clearly."
            techStack={['DSA', 'Aptitude', 'Logic']}
            color="cyan"
            isOpen={activeCardIndex === 0}
            onClick={() => handleCardClick(0)}
            variants={cardVariants}
          />
          {/* Card 2: BACKEND */}
          <HologramCard 
            icon={Server}
            subtitle="BACKEND"
            title="System Arch"
            shortDesc="Building scalable backend systems."
            detailedDesc="Developing backend services and REST APIs using Spring Boot, with a focus on clean architecture, scalability, and performance."
            techStack={['Java', 'Spring Boot', 'REST']}
            color="blue"
            isOpen={activeCardIndex === 1}
            onClick={() => handleCardClick(1)}
            variants={cardVariants}
          />
          {/* Card 3: DATA */}
          <HologramCard 
            icon={Database}
            subtitle="DATA"
            title="Database Eng"
            shortDesc="Designing reliable data systems."
            detailedDesc="Working with relational databases like MySQL and PostgreSQL to design schemas, write optimized queries, and ensure data consistency."
            techStack={['MySQL', 'Postgres', 'SQL']}
            color="purple"
            isOpen={activeCardIndex === 2}
            onClick={() => handleCardClick(2)}
            variants={cardVariants}
          />
          {/* Card 4: FRONTEND */}
          <HologramCard 
            icon={Globe}
            subtitle="FRONTEND"
            title="Interactive UI"
            shortDesc="Creating responsive interfaces."
            detailedDesc="Building clean, responsive interfaces using modern frontend technologies, focused on usability and performance."
            techStack={['React', 'JS', 'CSS']}
            color="indigo"
            isOpen={activeCardIndex === 3}
            onClick={() => handleCardClick(3)}
            variants={cardVariants}
          />
          {/* Card 5: AI */}
          <HologramCard 
            icon={Sparkles}
            subtitle="AI"
            title="Productivity"
            shortDesc="Leveraging AI for smart workflows."
            detailedDesc="Using AI prompting effectively to accelerate development, automate repetitive tasks, and build better software solutions."
            techStack={['Prompting', 'Automation']}
            color="emerald"
            isOpen={activeCardIndex === 4}
            onClick={() => handleCardClick(4)}
            variants={cardVariants}
          />
        </motion.div>

      </div>
    </section>
  );
};

export default About;