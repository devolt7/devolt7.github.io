import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Code2, Server, Layout, Database, Globe, Cpu, Sparkles, Terminal } from 'lucide-react';

// Define types
interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: any;
  color: string; // Tailwind color name (e.g., 'blue', 'cyan')
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "LANGUAGES",
    icon: Code2,
    color: "blue",
    skills: [
      { name: "Java", level: 90 },
      { name: "Python", level: 80 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 70 },
      { name: "C / C++", level: 60 }
    ]
  },
  {
    title: "BACKEND & DATABASE",
    icon: Server,
    color: "cyan",
    skills: [
      { name: "Spring Boot", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "Node.js", level: 70 },
      { name: "MongoDB", level: 60 },
      { name: "Microservices", level: 55 }
    ]
  },
  {
    title: "FRONTEND & TOOLS",
    icon: Layout,
    color: "indigo",
    skills: [
      { name: "React", level: 85 },
      { name: "Tailwind CSS", level: 80 },
      { name: "Git / GitHub", level: 85 },
      { name: "Linux", level: 70 },
      { name: "Docker", level: 60 }
    ]
  }
];

const otherSkills = [
  { name: "DSA & Problem Solving", icon: Cpu, color: "text-rose-400", border: "border-rose-500/30", bg: "bg-rose-500/10" },
  { name: "SQL", icon: Database, color: "text-amber-400", border: "border-amber-500/30", bg: "bg-amber-500/10" },
  { name: "REST APIs", icon: Globe, color: "text-emerald-400", border: "border-emerald-500/30", bg: "bg-emerald-500/10" },
  { name: "AI Prompt Engineering", icon: Sparkles, color: "text-purple-400", border: "border-purple-500/30", bg: "bg-purple-500/10" }
];

// Liquid Skill Bar Component
const SkillBar: React.FC<{ skill: Skill; color: string; delay: number }> = ({ skill, color, delay }) => (
  <div className="mb-6 last:mb-0">
    <div className="flex justify-between mb-1.5">
      <span className="text-slate-300 text-sm font-medium tracking-wide">
        {skill.name}
      </span>
      <span className={`text-${color}-400 text-xs font-mono font-bold`}>
        {skill.level}%
      </span>
    </div>
    
    {/* Bar Track */}
    <div className="h-4 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800 shadow-inner relative z-0">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]"></div>

      {/* Animated Liquid Fill */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: false }}
        transition={{ type: "spring", stiffness: 40, damping: 10, mass: 1, delay: delay }}
        className={`h-full relative bg-gradient-to-r from-${color}-600/80 via-${color}-500 to-${color}-400 rounded-l-full rounded-r-full overflow-hidden`}
      >
        {/* 1. Internal Flowing Wave/Sheen */}
        <motion.div 
            className="absolute inset-0 -left-full w-[200%]"
            style={{ background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)` }}
            animate={{ x: ["0%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        
        {/* 2. Surface Tension / Gloss (Top highlight) */}
        <div className="absolute top-[2px] left-1 right-1 h-[30%] bg-gradient-to-b from-white/40 to-transparent rounded-full"></div>

        {/* 3. Bubbles Effect */}
        <div className="absolute inset-0 overflow-hidden">
             {[...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-white/20 rounded-full"
                    initial={{ y: 20, x: 0, opacity: 0 }}
                    animate={{ y: -10, x: Math.sin(i) * 10, opacity: [0, 1, 0] }}
                    transition={{ 
                        repeat: Infinity, 
                        duration: 1.5 + Math.random(), 
                        delay: Math.random() * 2,
                        ease: "easeOut" 
                    }}
                    style={{
                        left: `${20 + i * 30}%`,
                        width: Math.random() * 4 + 2,
                        height: Math.random() * 4 + 2,
                    }}
                />
             ))}
        </div>

        {/* 4. Leading Edge Pulse */}
        <motion.div 
            className={`absolute right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]`}
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </div>
  </div>
);

const Skills: React.FC = () => {
  const staggerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 50, damping: 14 }
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 font-sci-fi">
            TECHNICAL <span className="text-cyan-400">ARSENAL</span>
          </h2>
          <p className="text-slate-400 text-lg">My stack for building digital solutions.</p>
        </motion.div>

        {/* Categories Grid - Clean, Open Layout */}
        <motion.div 
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 max-w-7xl mx-auto mb-20"
        >
          {skillCategories.map((cat, index) => (
            <motion.div 
                key={cat.title}
                variants={cardVariants}
                className="relative group"
            >
                {/* Clean Header with Animated Icon */}
                <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-4">
                    <motion.div
                        whileHover={{ rotate: 360, scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className={`p-3.5 rounded-2xl bg-slate-900 border border-slate-800 shadow-md flex items-center justify-center relative overflow-hidden group-hover:border-${cat.color}-500/40 group-hover:shadow-[0_0_20px_rgba(0,0,0,0.3)] transition-colors duration-300`}
                    >
                        {/* Inner glow on hover */}
                        <div className={`absolute inset-0 bg-${cat.color}-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                        
                        <cat.icon className={`text-${cat.color}-400 relative z-10`} size={28} />
                    </motion.div>

                    <h3 className="text-xl font-bold font-sci-fi text-slate-100 tracking-wide group-hover:text-white transition-colors">
                        {cat.title}
                    </h3>
                </div>

                {/* Skills List */}
                <div className="pr-4">
                    {cat.skills.map((skill, i) => (
                        <SkillBar 
                            key={skill.name} 
                            skill={skill} 
                            color={cat.color} 
                            delay={0.2 + (i * 0.1)} // Cascading delay inside card
                        />
                    ))}
                </div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- CORE COMPETENCIES (Tag Badges) --- */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto border-t border-slate-800/50 pt-12"
        >
            <div className="w-full text-center mb-4">
                <span className="text-sm font-mono text-slate-500 uppercase tracking-widest">Also experienced with</span>
            </div>
            
            {otherSkills.map((item, idx) => (
                <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={`flex items-center gap-3 px-6 py-3 rounded-full border ${item.border} ${item.bg} backdrop-blur-sm cursor-default transition-all shadow-lg`}
                >
                    <item.icon size={18} className={item.color} />
                    <span className="text-slate-200 font-bold text-sm tracking-wide">{item.name}</span>
                </motion.div>
            ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;