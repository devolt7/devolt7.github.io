import React from 'react';
import { motion } from 'framer-motion';

// --- ELITE BACKGROUND: Digital Particle Atmosphere ---
// Replaces the "bakwaas" (chaotic) animation with something smooth and premium.

const Particle: React.FC<{ delay: number; xStart: number }> = ({ delay, xStart }) => (
    <motion.div
        className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-0"
        style={{ left: `${xStart}%`, top: '100%' }}
        animate={{ 
            top: '0%', 
            opacity: [0, 0.4, 0], 
            scale: [0, 1, 0] 
        }}
        transition={{ 
            duration: Math.random() * 5 + 8, // Slow, elegant rise
            repeat: Infinity, 
            delay: delay, 
            ease: "linear" 
        }}
    />
);

const FloatingShapes: React.FC = () => {
  // Generate random particles
  const particles = Array.from({ length: 20 }).map((_, i) => ({
      delay: Math.random() * 10,
      xStart: Math.random() * 100
  }));

  return (
    <div className="fixed inset-0 overflow-hidden z-0 pointer-events-none">
      
      {/* 1. Deep Gradient Background Base (Subtle) */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950 to-[#0B1120]"></div>

      {/* 2. Rotating Network Orbs (Slow, majestic) */}
      <motion.div 
        className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] bg-cyan-900/5 rounded-full blur-[100px]"
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute top-[40%] -right-[10%] w-[40vw] h-[40vw] bg-blue-900/5 rounded-full blur-[120px]"
        animate={{ rotate: -360, scale: [1, 1.2, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      {/* 3. The Digital Rise (Rising Particles) */}
      <div className="absolute inset-0">
          {particles.map((p, i) => (
              <Particle key={i} delay={p.delay} xStart={p.xStart} />
          ))}
      </div>

      {/* 4. Grid Overlay (Very Faint Tech Feel) */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
            backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
        }}
      ></div>

      {/* 5. Shooting Data Lines (Occasional) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <motion.line
            x1="0" y1="20%" x2="100%" y2="20%"
            stroke="url(#gradLine)"
            strokeWidth="1"
            strokeDasharray="100 2000"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -2100 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
            className="opacity-20"
        />
        <motion.line
            x1="100%" y1="70%" x2="0" y2="70%"
            stroke="url(#gradLine)"
            strokeWidth="1"
            strokeDasharray="100 2000"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: 2100 }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 4 }}
            className="opacity-10"
        />
        <defs>
            <linearGradient id="gradLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="transparent" />
            </linearGradient>
        </defs>
      </svg>
      
    </div>
  );
};

export default FloatingShapes;