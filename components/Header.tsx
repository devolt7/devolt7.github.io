import React from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 h-10 bg-slate-950/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4 sm:px-6 select-none"
    >
        {/* Animated Bottom Border Scanline */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-50 overflow-hidden">
            <motion.div 
                className="w-1/2 h-full bg-cyan-400 blur-[2px]"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
        </div>

        {/* Left Side: Name */}
        <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
                <span className="text-cyan-500/50 font-mono text-[10px] hidden sm:inline-block">SYSTEM_ONLINE</span>
            </div>
            <h1 className="text-slate-200 font-bold font-sci-fi text-xs tracking-[0.15em] uppercase">
                DEVKANT PRAJAPATI
            </h1>
        </div>

        {/* Center Decoration (Hidden on small mobile) */}
        <div className="hidden md:flex items-center gap-2 opacity-20">
            <div className="h-[1px] w-12 bg-slate-100"></div>
            <div className="text-[8px] tracking-[0.3em] font-mono text-slate-100">///</div>
            <div className="h-[1px] w-12 bg-slate-100"></div>
        </div>

        {/* Right Side: Portfolio Label */}
        <div className="flex items-center gap-2">
            <span className="text-slate-400 font-mono text-[10px] font-medium tracking-widest uppercase">
                PORTFOLIO <span className="text-cyan-500/70">V1.0</span>
            </span>
            <div className="w-[1px] h-3 bg-slate-700 mx-1"></div>
             <a href="mailto:workfordevkant@gmail.com" className="group flex items-center gap-1.5 cursor-pointer hover:text-cyan-400 transition-colors">
                <span className="w-1 h-1 bg-green-500 rounded-full"></span>
                <span className="text-[9px] font-bold tracking-wider text-slate-500 group-hover:text-cyan-400 transition-colors">HIRE ME</span>
            </a>
        </div>
    </motion.header>
  );
};

export default Header;