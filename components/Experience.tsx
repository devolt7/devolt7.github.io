import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, GraduationCap, CheckCircle2, Loader2, BookOpen, Trophy, Youtube, Code, ShieldCheck, Database, Cloud, Zap, ChevronDown } from 'lucide-react';

interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  year: string;
  status: 'Ongoing' | 'Completed';
  score?: string;
  description: string;
  achievement?: string; 
  location?: string;
  color: string;
  progress?: number;
}

interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: any;
    color: string; // Tailwind color name
}

const education: EducationItem[] = [
  {
    id: 1,
    degree: "B.Tech in Computer Science",
    institution: "Indraprastha University",
    year: "2024 – 2028",
    status: "Ongoing",
    location: "New Delhi",
    score: "Semester 4",
    color: "cyan",
    progress: 50,
    achievement: "Maintained 9.1 CGPA in 1st Year",
    description: "Deep diving into Data Structures, Algorithms, and System Design."
  },
  {
    id: 2,
    degree: "Class XII (Senior Secondary)",
    institution: "Kendriya Vidyalaya",
    year: "2023 - 2024",
    status: "Completed",
    location: "New Delhi",
    score: "71.4%",
    color: "emerald",
    achievement: "Science Stream with Maths & CS",
    description: "Major in Physics, Chemistry, and Mathematics with Computer Science. Learned basics of Python and SQL."
  },
  {
    id: 3,
    degree: "Class X (Secondary)",
    institution: "Kendriya Vidyalaya",
    year: "2021 - 2022",
    status: "Completed",
    location: "New Delhi",
    score: "87.4%",
    color: "emerald",
    achievement: "Distinction in Science & Maths",
    description: "Strong academic foundation with active participation in Science Exhibitions."
  }
];

const achievements: Achievement[] = [
    {
        id: "a1",
        title: "Creative & Competitive",
        description: "Secured 1st position in Drawing and Football at the school level, demonstrating creativity, discipline, and competitive spirit from an early stage.",
        icon: Trophy,
        color: "amber"
    },
    {
        id: "a2",
        title: "YouTuber (5M+ Views)",
        description: "Content Creator since 2019 managing multiple channels. Hands-on experience in video editing and storytelling, accumulating over 5 million views across platforms.",
        icon: Youtube,
        color: "red"
    },
    {
        id: "a3",
        title: "SIH Hackathon Finalist",
        description: "Selected at the college level for SIH (Smart India Hackathon), gaining exposure to problem-solving under real-world constraints and collaborative product development.",
        icon: Code,
        color: "blue"
    },
    {
        id: "a4",
        title: "Oracle SQL Certified",
        description: "Oracle Certified in SQL, validating strong fundamentals in relational databases and query optimization.",
        icon: Database,
        color: "orange"
    },
    {
        id: "a5",
        title: "AI Prompt Engineering",
        description: "Certified in AI Prompt Engineering with practical experience using AI tools to enhance productivity, automate workflows, and build intelligent content-driven solutions.",
        icon: Zap,
        color: "purple"
    },
    {
        id: "a6",
        title: "Google Cloud Certified",
        description: "Google Cloud Skill Boost Certified, reflecting foundational exposure to modern cloud concepts and platforms.",
        icon: Cloud,
        color: "sky"
    },
    {
        id: "a7",
        title: "Active Challenger",
        description: "Actively participate in hackathons, technical challenges, and self-driven learning initiatives to continuously expand technical and problem-solving capabilities.",
        icon: ShieldCheck,
        color: "emerald"
    }
];

// --- COMPONENT: EXPANDABLE ACHIEVEMENT CARD ---
// Now accepts props for controlled state
const AchievementCard: React.FC<{ item: Achievement; isOpen: boolean; onClick: () => void }> = ({
    item,
    isOpen,
    onClick
}) => {
    const Icon = item.icon as any;
    return (
        <motion.div
            layout // Enable layout animation for smooth resizing
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            onClick={onClick}
            className={`cursor-pointer bg-slate-900 border ${isOpen ? `border-${item.color}-500/50 shadow-[0_0_15px_rgba(var(--color),0.1)] scale-[1.02]` : 'border-slate-800 hover:border-slate-700 hover:scale-[1.01]'} rounded-xl overflow-hidden transition-all duration-300`}
            style={{ "--color": item.color } as any}
        >
            <motion.div layout="position" className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-${item.color}-500/10 text-${item.color}-400`}>
                        <Icon size={20} />
                    </div>
                    <h4 className={`font-bold text-sm ${isOpen ? 'text-white' : 'text-slate-300'}`}>{item.title}</h4>
                </div>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    className="text-slate-500"
                >
                    <ChevronDown size={16} />
                </motion.div>
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="px-4 pb-4 overflow-hidden"
                    >
                        <div className={`pt-2 border-t border-slate-800/50 text-xs text-slate-400 leading-relaxed`}>
                            {item.description}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const Experience: React.FC = () => {
  // Lifted state to parent to ensure only one expands at a time
  const [activeAchievementId, setActiveAchievementId] = useState<string | null>(null);

  const toggleAchievement = (id: string) => {
    setActiveAchievementId(prev => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="py-24 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 font-sci-fi">
            ACADEMIC <span className="text-cyan-400">ROADMAP</span>
          </h2>
          <p className="text-slate-400 text-lg">My educational milestones and current status.</p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-6xl mx-auto mb-24">
            
            {/* CENTRAL VERTICAL LINE */}
            <div className="absolute left-[20px] md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[3px] bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                    className="absolute top-0 left-0 w-full h-32 bg-gradient-to-t from-transparent via-cyan-500 to-transparent"
                    animate={{ top: ['100%', '-20%'] }} 
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
            </div>

            <div className="space-y-16">
              {education.map((edu, index) => {
                const isEven = index % 2 === 0;
                const isOngoing = edu.status === 'Ongoing';
                
                return (
                  <motion.div 
                    key={edu.id}
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.1, type: "spring", stiffness: 50 }}
                    className={`relative flex flex-col md:flex-row items-start md:items-center w-full ${isEven ? 'md:flex-row-reverse' : ''}`}
                  >
                    
                    {/* SPACER FOR OPPOSITE SIDE (Desktop only) */}
                    <div className="hidden md:block md:w-1/2" />

                    {/* CENTRAL NODE */}
                    <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="absolute left-[11px] md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center z-20 mt-1.5 md:mt-0"
                    >
                         <div className={`w-5 h-5 rounded-full border-2 ${isOngoing ? 'border-cyan-400 bg-slate-950' : 'border-emerald-500 bg-slate-950'} shadow-[0_0_15px_rgba(0,0,0,1)] relative flex items-center justify-center`}>
                            <div className={`w-2 h-2 rounded-full ${isOngoing ? 'bg-cyan-400 animate-pulse' : 'bg-emerald-500'}`} />
                         </div>
                         
                         <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] bg-slate-700 w-16 -z-10 ${isEven ? 'right-4' : 'left-4'}`}>
                            <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: '100%' }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className={`h-full ${isOngoing ? 'bg-cyan-500/50' : 'bg-emerald-500/30'}`} 
                            />
                         </div>
                    </motion.div>

                    {/* CONTENT CARD */}
                    <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16' : 'md:pl-16'}`}>
                        <div className="group relative">
                            <div className="md:hidden absolute top-4 -left-12 w-8 h-[2px] bg-slate-700"></div>

                            <div className={`
                                relative overflow-hidden rounded-2xl border p-6 transition-all duration-300
                                ${isOngoing 
                                    ? 'bg-slate-900/80 border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.1)]' 
                                    : 'bg-slate-950/80 border-slate-800 hover:border-emerald-500/30'}
                            `}>
                                {isOngoing && (
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                                )}

                                <div className="flex justify-between items-start mb-4">
                                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase border ${
                                        isOngoing 
                                        ? 'bg-cyan-950/50 text-cyan-400 border-cyan-500/30' 
                                        : 'bg-emerald-950/30 text-emerald-400 border-emerald-500/20'
                                    }`}>
                                        {isOngoing ? <Loader2 size={10} className="animate-spin" /> : <CheckCircle2 size={10} />}
                                        {edu.status}
                                    </div>
                                    <div className="flex items-center gap-1.5 text-slate-400 font-mono text-xs">
                                        <Calendar size={12} />
                                        {edu.year}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <h3 className={`text-xl font-bold font-sci-fi mb-1 ${isOngoing ? 'text-white' : 'text-slate-200'}`}>
                                        {edu.degree}
                                    </h3>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-slate-400 mb-3">
                                        <span className="flex items-center gap-1.5 font-medium text-slate-300">
                                            <GraduationCap size={14} className={isOngoing ? 'text-cyan-400' : 'text-emerald-500'}/>
                                            {edu.institution}
                                        </span>
                                        {edu.location && (
                                            <span className="hidden sm:block w-1 h-1 rounded-full bg-slate-600"></span>
                                        )}
                                        {edu.location && (
                                            <span className="flex items-center gap-1 text-xs">
                                                <MapPin size={10} /> {edu.location}
                                            </span>
                                        )}
                                    </div>
                                    
                                    {edu.achievement && (
                                        <div className={`
                                                mt-3 mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold tracking-wide
                                                ${isOngoing 
                                                    ? 'bg-cyan-950/40 border-cyan-500/30 text-cyan-200 shadow-[0_0_10px_rgba(6,182,212,0.1)]' 
                                                    : 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'}
                                            `}
                                        >
                                            <Trophy size={14} className={isOngoing ? 'text-cyan-400' : 'text-emerald-400'} />
                                            <span>{edu.achievement}</span>
                                        </div>
                                    )}

                                    <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-slate-800 pl-3">
                                        {edu.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                                    {isOngoing ? (
                                        <div className="w-full">
                                            <div className="flex justify-between text-[10px] uppercase font-bold text-cyan-400 mb-1.5">
                                                <span>Degree Progress</span>
                                                <span>{edu.progress || 25}%</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${edu.progress || 25}%` }}
                                                    transition={{ duration: 1.5, delay: 0.5 }}
                                                    className="h-full bg-cyan-500 relative"
                                                >
                                                    <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/50 blur-[2px]"></div>
                                                </motion.div>
                                            </div>
                                            <div className="mt-2 text-[10px] text-slate-500 font-mono">
                                                Current Status: <span className="text-slate-300">{edu.score}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            <div className="bg-emerald-500/10 p-1.5 rounded-full text-emerald-400">
                                                <BookOpen size={14} />
                                            </div>
                                            <div>
                                                <div className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Final Score</div>
                                                <div className="text-sm font-bold text-emerald-400 font-mono">{edu.score}</div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                            </div>
                        </div>
                    </div>

                  </motion.div>
                );
              })}
            </div>
        </div>

        {/* --- ACHIEVEMENTS & HIGHLIGHTS SECTION --- */}
        <div className="max-w-4xl mx-auto border-t border-slate-800/50 pt-16">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                className="text-center mb-10"
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/20 border border-amber-500/20 text-amber-400 text-sm font-bold tracking-wide mb-3">
                    <Trophy size={16} /> HALL OF FAME
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white font-sci-fi">ACHIEVEMENTS & CERTIFICATIONS</h3>
                <p className="text-slate-500 mt-2 text-sm">Click to expand details</p>
            </motion.div>

            {/* Mutually Exclusive Accordion Grid */}
            <motion.div 
                layout 
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
                {achievements.map((item) => (
                    <AchievementCard 
                        key={item.id} 
                        item={item} 
                        isOpen={activeAchievementId === item.id}
                        onClick={() => toggleAchievement(item.id)}
                    />
                ))}
            </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Experience;