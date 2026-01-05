import React, { useState, useEffect } from 'react';
import heroImg from './heroimg.jpeg';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, Variants } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Coffee, Bug, Zap, FileDown, Heart } from 'lucide-react';

// --- ANIMATION: Cute Astro-Bot (LOVABLE INTERACTIVE MODE) ---
const CuteRobot = () => {
  const [isKissing, setIsKissing] = useState(false);

  const handleInteraction = () => {
    if (isKissing) return;
    setIsKissing(true);
    // Reset after animation
    setTimeout(() => setIsKissing(false), 2000);
  };

  return (
    <motion.div
      className="absolute -top-16 -left-10 z-50 cursor-pointer group" 
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      style={{ transform: "translateZ(80px)" }}
      onClick={(e) => {
        e.stopPropagation();
        handleInteraction();
      }}
      whileHover={{ scale: 1.05 }}
    >
        {/* Tooltip hint */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-slate-800 text-[10px] text-pink-300 px-2 py-1 rounded border border-pink-500/30 pointer-events-none">
            Say Hi!
        </div>

        {/* Shadow underneath */}
        <motion.div 
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-3 bg-black/20 blur-md rounded-[100%]"
            animate={{ scale: [1, 0.8, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Robot Container */}
        <motion.div 
            className="relative w-24 h-28 flex flex-col items-center"
            animate={isKissing ? { rotate: [0, -5, 5, 0], scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5, ease: "easeInOut" }}
        >
            
            {/* FLYING HEARTS ANIMATION */}
            <AnimatePresence>
                {isKissing && (
                    <>
                        {[...Array(3)].map((_, i) => (
                             <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                                animate={{ 
                                    opacity: [0, 1, 0], 
                                    scale: [0.5, 1.2, 1], 
                                    x: (i - 1) * 30, 
                                    y: -60 - (i * 20) 
                                }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1.5, delay: i * 0.2, ease: "easeOut" }}
                                className="absolute top-10 z-50 text-pink-500"
                             >
                                <Heart fill="currentColor" size={20 + i * 5} />
                             </motion.div>
                        ))}
                        
                        {/* MWAH TEXT */}
                        <motion.div
                            initial={{ scale: 0, y: 0, opacity: 0, rotate: -10 }}
                            animate={{ scale: 1.2, y: -80, opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute -top-12 right-[-40px] font-black italic text-pink-400 text-lg tracking-widest z-50 drop-shadow-md bg-white/10 backdrop-blur-sm px-2 py-1 rounded-lg border border-pink-500/30"
                        >
                            MWAH!
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Propeller */}
            <motion.div 
                className="absolute -top-3 z-10"
                animate={{ rotateY: 360 }}
                transition={{ duration: isKissing ? 0.2 : 0.6, repeat: Infinity, ease: "linear" }}
            >
                <div className="w-16 h-1 bg-slate-400/50 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-slate-300 rounded-full border border-slate-400"></div>
            </motion.div>
            <div className="w-1 h-3 bg-slate-400 -mt-2"></div>

            {/* Head */}
            <div className={`w-20 h-16 bg-white rounded-2xl border-2 border-slate-200 shadow-xl overflow-hidden relative z-20 flex items-center justify-center transition-colors duration-300 ${isKissing ? 'shadow-pink-200/50 border-pink-200' : ''}`}>
                {/* Face Screen */}
                <div className="w-[90%] h-[80%] bg-slate-900 rounded-xl flex flex-col items-center justify-center relative overflow-hidden">
                    
                    {/* Eyes Container */}
                    <div className="flex gap-3 mb-1 relative z-10">
                        {/* Left Eye */}
                        <motion.div 
                            className={`w-3 h-4 rounded-full shadow-[0_0_10px_currentColor] transition-all duration-300 ${isKissing ? 'bg-pink-400 text-pink-400 h-1 w-4 mt-2' : 'bg-cyan-400 text-cyan-400'}`}
                            animate={!isKissing ? { scaleY: [1, 0.1, 1] } : { scaleY: 1, rotate: -10 }}
                            transition={!isKissing ? { duration: 3, repeat: Infinity, repeatDelay: 3 } : {}}
                        >
                            {!isKissing && <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-white rounded-full opacity-80"></div>}
                        </motion.div>
                        
                        {/* Right Eye */}
                        <motion.div 
                            className={`w-3 h-4 rounded-full shadow-[0_0_10px_currentColor] transition-all duration-300 ${isKissing ? 'bg-pink-400 text-pink-400 h-1 w-4 mt-2' : 'bg-cyan-400 text-cyan-400'}`}
                            animate={!isKissing ? { scaleY: [1, 0.1, 1] } : { scaleY: 1, rotate: 10 }}
                            transition={!isKissing ? { duration: 3, repeat: Infinity, repeatDelay: 3 } : {}}
                        >
                            {!isKissing && <div className="absolute top-0.5 right-0.5 w-1 h-1 bg-white rounded-full opacity-80"></div>}
                        </motion.div>
                    </div>

                    {/* Blushing Cheeks (Hidden unless kissing) */}
                    <motion.div 
                        className="absolute top-7 w-full flex justify-between px-3 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isKissing ? 1 : 0 }}
                    >
                         <div className="w-2 h-1 bg-pink-500/50 blur-sm rounded-full"></div>
                         <div className="w-2 h-1 bg-pink-500/50 blur-sm rounded-full"></div>
                    </motion.div>

                    {/* Tiny Smile / Mouth */}
                     <motion.div 
                        className={`w-4 h-2 border-b-2 rounded-full opacity-60 transition-all ${isKissing ? 'border-pink-400 w-2 h-2 border-2 rounded-full mt-1 bg-pink-500/20' : 'border-slate-500'}`}
                        animate={isKissing ? { scale: [1, 0.8, 1] } : {}}
                     />
                    
                    {/* Screen Reflection */}
                    <div className="absolute top-0 right-0 w-8 h-8 bg-white/5 rounded-full blur-md -mr-2 -mt-2"></div>
                </div>
            </div>

            {/* Neck */}
            <div className="w-8 h-2 bg-slate-300 -mt-1 relative z-10"></div>

            {/* Body */}
            <div className="w-14 h-12 bg-white rounded-b-3xl rounded-t-lg border-2 border-slate-200 shadow-md relative z-20 flex items-center justify-center">
                {/* Chest Emblem */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors duration-300 ${isKissing ? 'bg-pink-100 border-pink-200' : 'bg-cyan-100 border-cyan-200'}`}>
                    {isKissing ? (
                        <Heart size={12} className="text-pink-500 fill-pink-500 animate-pulse" />
                    ) : (
                        <Zap size={12} className="text-cyan-500 fill-cyan-500" />
                    )}
                </div>
            </div>

            {/* Arms */}
            <div className="absolute top-[68px] w-24 flex justify-between px-1 z-30">
                 {/* Left Arm - Moves to mouth when kissing */}
                 <motion.div 
                    className="w-4 h-8 bg-white rounded-full border border-slate-200 shadow-sm"
                    animate={isKissing 
                        ? { rotate: "45deg", x: 15, y: -10 } 
                        : { rotate: ["20deg", "25deg", "20deg"], x: 0, y: 0 }
                    }
                    transition={{ duration: 0.5 }}
                 />
                 {/* Right Arm - Moves to mouth when kissing */}
                 <motion.div 
                    className="w-4 h-8 bg-white rounded-full border border-slate-200 shadow-sm"
                    animate={isKissing 
                        ? { rotate: "-45deg", x: -15, y: -10 } 
                        : { rotate: ["-20deg", "-25deg", "-20deg"], x: 0, y: 0 }
                    }
                    transition={{ duration: 0.5 }}
                 />
            </div>
            
            {/* Holographic Mini Laptop (Hide when kissing) */}
            {!isKissing && (
                <motion.div 
                    className="absolute bottom-5 z-40 bg-slate-800 w-12 h-8 rounded-md border border-slate-600 flex items-center justify-center shadow-lg transform rotate-x-12"
                    style={{ transform: "rotateX(20deg)" }}
                    animate={{ y: [0, 2, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="w-10 h-6 bg-slate-900 rounded-sm border border-slate-700 relative overflow-hidden">
                        <motion.div 
                            className="w-full bg-cyan-500/20 h-1 mb-0.5 rounded-full"
                            animate={{ width: ["20%", "80%", "40%"] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <motion.div 
                            className="w-full bg-green-500/20 h-1 mb-0.5 rounded-full"
                            animate={{ width: ["50%", "30%", "90%"] }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                        />
                    </div>
                </motion.div>
            )}

        </motion.div>
    </motion.div>
  );
};

const SocialLink = ({ href, icon: Icon }: { href: string, icon: any }) => (
  <motion.a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.2, rotate: 5, color: "#22d3ee" }}
    whileTap={{ scale: 0.9 }}
    className="text-slate-400 transition-colors"
  >
    <Icon size={32} />
  </motion.a>
);

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [delta, setDelta] = useState(100);
  
  // --- REMOVED SCROLL FADE TRANSFORMATIONS ---
  // The user requested to remove all scroll-based fading/shrinking as it was obscuring content.
  // We keep the logic for mouse interactions only.

  // --- 3D TILT LOGIC ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 40, damping: 25, mass: 1.2 }; 
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]); 
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);
  const glareOpacity = useTransform(mouseX, [-0.5, 0.5], [0, 0.4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const xPct = (e.clientX - rect.left) / width - 0.5;
    const yPct = (e.clientY - rect.top) / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const words = [
    "Software Developer", 
    "Java Spring Boot Developer", 
    "Full Stack Web Developer",
    "YouTuber"
  ];

  useEffect(() => {
    let ticker = setTimeout(() => {
      tick();
    }, delta);
    return () => clearTimeout(ticker);
  }, [text, delta]);

  const tick = () => {
    let i = loopNum % words.length;
    let fullText = words[i];
    let updatedText = isDeleting 
      ? fullText.substring(0, text.length - 1) 
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setDelta(40);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(2000);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(100);
    } else if (!isDeleting) {
        setDelta(100);
    }
  };

  // Stagger container for text elements
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } }
  };

  return (
    <motion.section 
      id="hero" 
      // Removed the scroll-linked style transformations entirely.
      className="min-h-screen flex items-center justify-center relative pt-32 lg:pt-48 pb-20 overflow-visible"
    >
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
        
        {/* LEFT: 3D Profile Container */}
        <motion.div 
            className="order-2 lg:order-1 flex justify-center lg:justify-end relative group perspective-1000"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ perspective: 1200 }} 
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* The 3D Rotating Card Wrapper */}
            <motion.div 
                className="relative w-72 h-80 sm:w-96 sm:h-[28rem] lg:w-[30rem] lg:h-[34rem]"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                // Floating animation
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
                {/* 1. Animated Cute Robot */}
                <CuteRobot />

                {/* 2. Background Glow */}
                <div 
                    className="absolute -inset-8 bg-gradient-to-tr from-cyan-600/20 via-blue-500/20 to-indigo-500/20 rounded-[3rem] blur-3xl opacity-40 animate-pulse transition-all duration-700 group-hover:opacity-70 group-hover:blur-[40px]"
                    style={{ transform: "translateZ(-50px)" }} 
                ></div>
                
                {/* 3. Main Image Container */}
                <motion.div 
                    className="absolute inset-0 bg-slate-950 rounded-[2.5rem] overflow-hidden border border-cyan-500/30 shadow-2xl shadow-cyan-900/10 z-10"
                    style={{ transform: "translateZ(0px)" }}
                >
                    <img
                      src={heroImg}
                      alt="Devkant Prajapati"
                      className="w-full h-full object-cover object-center opacity-90 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
                    <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay group-hover:bg-cyan-500/0 transition-colors duration-500"></div>

                    {/* DYNAMIC GLARE EFFECT */}
                    <motion.div 
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        style={{
                            background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0) 100%)",
                            opacity: glareOpacity,
                            mixBlendMode: "overlay"
                        }}
                    />

                    {/* SOCIAL DOCK IN IMAGE */}
                    <div 
                        className="absolute bottom-6 left-0 right-0 flex justify-center z-30"
                        style={{ transform: "translateZ(20px)" }}
                    >
                        <div className="flex items-center gap-5 px-6 py-2.5 bg-slate-950/60 backdrop-blur-md border border-slate-700/50 rounded-full shadow-lg hover:shadow-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
                            <a href="https://github.com/devolt7" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all duration-200">
                                <Github size={20} />
                            </a>
                            <div className="w-[1px] h-4 bg-slate-700"></div>
                            <a href="https://www.linkedin.com/in/devolt7/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 hover:scale-110 transition-all duration-200">
                                <Linkedin size={20} />
                            </a>
                            <div className="w-[1px] h-4 bg-slate-700"></div>
                            <a href="mailto:workfordevkant@gmail.com" className="text-slate-400 hover:text-red-400 hover:scale-110 transition-all duration-200">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* --- FLOATING STICKERS --- */}
                {/* 1. Coffee Cup */}
                <motion.div 
                    animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }} 
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} 
                    className="absolute -left-6 bottom-32 z-20 bg-slate-900 border-2 border-amber-600/50 p-3 rounded-2xl shadow-lg shadow-amber-900/20"
                    style={{ transform: "translateZ(40px)" }}
                >
                    <Coffee size={24} className="text-amber-500" />
                    <motion.div 
                        className="absolute -top-4 left-1/2 w-1 h-3 bg-amber-500/50 rounded-full blur-[1px]"
                        animate={{ y: [-5, -15], opacity: [1, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                </motion.div>

                {/* 2. The Bug */}
                <motion.div 
                    animate={{ y: [0, 10, 0], x: [0, 5, 0] }} 
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} 
                    className="absolute -right-8 top-40 z-20 bg-slate-900 border-2 border-red-500/50 p-3 rounded-2xl shadow-lg shadow-red-900/20"
                    style={{ transform: "translateZ(60px)" }}
                >
                    <Bug size={24} className="text-red-500" />
                </motion.div>

                {/* 3. Lightning */}
                <motion.div 
                    animate={{ scale: [1, 1.1, 1], rotate: [0, -10, 0] }} 
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} 
                    className="absolute -right-4 -top-4 z-20 bg-slate-900 border-2 border-yellow-400/50 p-3 rounded-2xl shadow-lg shadow-yellow-900/20"
                    style={{ transform: "translateZ(30px)" }}
                >
                    <Zap size={24} className="text-yellow-400 fill-yellow-400" />
                </motion.div>

                {/* System Status Pill */}
                <motion.div 
                    animate={{ y: [0, -5, 0] }} 
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} 
                    className="absolute right-4 top-4 z-30 bg-slate-900/95 backdrop-blur-md border border-cyan-500/40 px-3 py-1.5 rounded-full flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                    style={{ transform: "translateZ(80px)" }}
                >
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_#22d3ee]"></div>
                    <span className="text-[10px] font-bold text-cyan-50 font-sci-fi tracking-wide">SYSTEM ONLINE</span>
                </motion.div>

                {/* Java Expert Pill */}
                <motion.div 
                    animate={{ y: [0, 5, 0] }} 
                    transition={{ duration: 5, repeat: Infinity, delay: 1, ease: "easeInOut" }} 
                    className="absolute -right-2 bottom-24 z-20 bg-slate-900/90 backdrop-blur-md border border-blue-500/40 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
                    style={{ transform: "translateZ(50px)" }}
                >
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_#3b82f6]"></div>
                    <span className="text-[10px] font-bold text-blue-50 font-sci-fi tracking-wide">JAVA DEV</span>
                </motion.div>
            </motion.div>
        </motion.div>

        {/* RIGHT: Text Content with Staggered Animation */}
        <motion.div 
            className="order-1 lg:order-2 text-center lg:text-left pt-6 lg:pt-0 pointer-events-none md:pointer-events-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-block pointer-events-auto">
            <span className="inline-block px-5 py-2 rounded-full bg-cyan-950/30 text-cyan-400 font-bold text-sm border border-cyan-500/20 mb-6 tracking-wide shadow-[0_0_15px_rgba(34,211,238,0.1)] cursor-cell">
              &lt;HELLO_WORLD /&gt;
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight font-sci-fi relative z-10">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 text-glow filter drop-shadow-sm">
                Devkant Prajapati
            </span>
          </motion.h1>
          
          <motion.div variants={itemVariants} className="text-xl sm:text-2xl lg:text-3xl text-slate-300 font-medium mb-8 flex items-baseline justify-center lg:justify-start flex-wrap gap-2 min-h-[40px]">
             <span>I am a</span>
             <div className="relative inline-flex items-center gap-0.5">
                 <span className="text-cyan-300 font-mono font-bold relative z-10">
                    {text}
                 </span>
                 <motion.span
                  animate={{ opacity: [1, 1, 0, 0] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 0.8, 
                    times: [0, 0.5, 0.5, 1],
                    ease: "linear"
                  }}
                  className="inline-block w-3 h-6 bg-cyan-400 align-middle"
                 />
             </div>
          </motion.div>

          <motion.p variants={itemVariants} className="text-slate-400 text-lg lg:text-xl max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed font-light tracking-wide">
            Building scalable, real-world software with clean architecture and strong problem-solving skills.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center pointer-events-auto">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-lg rounded-xl shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 min-w-[160px]"
            >
              View Work
            </motion.a>
            
            {/* RESUME BUTTON (ATS Optimized) */}
            <div className="relative group">
                <motion.a
                  href="/resume.pdf"
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3.5 bg-transparent border-2 border-slate-600 text-slate-200 font-bold text-lg rounded-xl hover:border-cyan-400 hover:text-cyan-400 transition-all flex items-center justify-center gap-2 min-w-[160px]"
                >
                  <FileDown size={20} /> Resume
                </motion.a>
                {/* ATS Tooltip */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-max opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-slate-500 font-mono tracking-wider">
                    ATS-Friendly • PDF
                </div>
            </div>
            
            <div className="flex gap-5 items-center justify-center sm:ml-4">
                <SocialLink href="https://github.com/devolt7" icon={Github} />
                <SocialLink href="https://www.linkedin.com/in/devolt7/" icon={Linkedin} />
                <SocialLink href="mailto:workfordevkant@gmail.com" icon={Mail} />
            </div>
          </motion.div>
        </motion.div>

      </div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cyan-500/30"
      >
        <ArrowDown size={36} />
      </motion.div>
    </motion.section>
  );
};

export default Hero;