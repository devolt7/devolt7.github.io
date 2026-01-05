import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { ExternalLink, Github, Layers, SearchX } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Portfolio Builder",
    description: "A high-performance, animated personal portfolio platform designed to replace traditional resumes with an interactive, scalable experience. Features optimized rendering and component-driven UI.",
    tags: ["React 18", "Framer Motion", "Tailwind"],
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop",
    link: "https://resumeforged.vercel.app/",
    color: "cyan"
  },
  {
    id: 2,
    title: "E-Commerce Backend",
    description: "A scalable backend system for an e-commerce platform, designed to handle users, products, and orders with secure authentication and efficient data flow.",
    tags: ["Spring Boot", "REST APIs", "MySQL", "JWT"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    link: "https://github.com/devolt7",
    color: "blue"
  },
  {
    id: 3,
    title: "Task Management System",
    description: "A full-stack task management system built to organize workflows efficiently, featuring real-time updates and a responsive, user-friendly interface.",
    tags: ["React", "Node.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1484417894907-623942c8ee29?q=80&w=1000&auto=format&fit=crop",
    link: "https://github.com/devolt7",
    color: "indigo"
  },
  {
    id: 4,
    title: "AI Content Automation",
    description: "An AI-powered platform for generating structured academic and technical content. Designed for quality, logical flow, and consistent formatting using Gemini Pro.",
    tags: ["Google AI Studio", "Gemini Pro", "Automation", "Web App"],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    color: "purple"
  }
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: "spring", stiffness: 60, damping: 15 }
  }
};

const ProjectCard: React.FC<{ project: Project; index: number; expanded: boolean; onToggle: () => void }> = ({ project, index, expanded, onToggle }) => {
  const isInProgress = project.tags.includes("In Progress") || project.title.includes("AI Content");

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -10 }}
      className={`bg-slate-900 rounded-xl border ${isInProgress ? 'border-purple-500/30 hover:border-purple-500' : 'border-slate-800 hover:border-cyan-500/50'} shadow-xl group transition-all duration-500 hover:shadow-[0_0_25px_rgba(0,0,0,0.3)] ${expanded ? 'overflow-visible' : 'overflow-hidden'}`}
    >
      {/* Browser Header - Dark Mode */}
      <div className="bg-slate-950 p-3 flex items-center gap-2 border-b border-slate-800">
        <div className={`w-3 h-3 rounded-full ${isInProgress ? 'bg-purple-600' : 'bg-cyan-600'}`}></div>
        <div className="w-3 h-3 rounded-full bg-blue-600"></div>
        <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
        <div className={`ml-4 bg-slate-900 px-3 py-1 rounded-md text-xs text-slate-500 font-mono w-full truncate border border-slate-800 ${isInProgress ? 'group-hover:text-purple-400' : 'group-hover:text-cyan-400'} transition-colors`}>
          ~/projects/{project.title.toLowerCase().replace(/\s/g, '-')}
        </div>
      </div>

      {/* Image with overlay */}
      <div className="relative overflow-hidden h-48">
        <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-all z-10"></div>
        <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter grayscale-[20%] group-hover:grayscale-0" />
        
        {/* Status Badge */}
        {isInProgress ? (
           <div className="absolute bottom-2 right-2 bg-purple-950/80 backdrop-blur px-2 py-1 rounded text-xs text-purple-300 font-bold border border-purple-500/30 flex items-center gap-1.5 shadow-lg z-20">
             <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></div>
             IN PROGRESS
           </div>
        ) : (
           <div className="absolute bottom-2 right-2 bg-cyan-950/80 backdrop-blur px-2 py-1 rounded text-xs text-cyan-300 font-bold border border-cyan-500/30 shadow-lg z-20">
             LIVE SYSTEM
           </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 relative">
        <div className="flex justify-between items-start mb-4">
          <h3 className={`text-xl font-bold font-sci-fi text-white ${isInProgress ? 'group-hover:text-purple-400' : 'group-hover:text-cyan-400'} transition-colors`}>{project.title}</h3>
          <motion.div 
              whileHover={{ rotate: 180, scale: 1.2 }}
              transition={{ type: "spring", stiffness: 200 }}
          >
              <Layers size={20} className={`text-slate-600 ${isInProgress ? 'group-hover:text-purple-400' : 'group-hover:text-cyan-400'} transition-colors`} />
          </motion.div>
        </div>
        
        <div className={`text-slate-400 mb-6 text-sm leading-relaxed transition-all duration-500 ${expanded ? '' : 'line-clamp-3'}`}>
          <p>{project.description}</p>
        </div>
        
        {/* Expand/Collapse button */}
        <button
          onClick={onToggle}
          className={`text-xs font-bold mb-4 px-3 py-1.5 rounded-md transition-all ${isInProgress ? 'text-purple-400 hover:bg-purple-500/10 border border-purple-500/30' : 'text-cyan-400 hover:bg-cyan-500/10 border border-cyan-500/30'}`}
        >
          {expanded ? '− Show Less' : '+ Read More'}
        </button>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className={`px-2 py-1 bg-slate-800 rounded text-xs font-medium border border-slate-700 transition-colors ${isInProgress ? 'text-purple-200 group-hover:border-purple-500/30' : 'text-cyan-200 group-hover:border-cyan-500/30'}`}>
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <motion.a
            href={project.link}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`flex-1 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                isInProgress 
                ? 'bg-gradient-to-r from-purple-700 to-indigo-600 hover:from-purple-600 hover:to-indigo-500 shadow-purple-900/20' 
                : 'bg-gradient-to-r from-blue-700 to-cyan-600 hover:from-blue-600 hover:to-cyan-500 shadow-cyan-900/20'
            }`}
          >
            <ExternalLink size={16} /> View
          </motion.a>
          
          {/* Jelly Pop Github Button */}
          <motion.a
            href={project.link}
            whileHover={{ 
              scale: [1, 1.15, 0.9, 1.1, 1],
              backgroundColor: "#1e293b", 
              borderColor: isInProgress ? "#a855f7" : "#22d3ee" 
            }}
            whileTap={{ scale: 0.8 }}
            transition={{ duration: 0.4 }}
            className="px-4 bg-slate-800 text-slate-300 rounded-lg font-bold flex items-center justify-center border border-slate-700 transition-colors group-hover:text-white"
          >
            <motion.div
               whileHover={{ rotate: [0, -15, 15, -15, 0] }}
               transition={{ duration: 0.5 }}
            >
              <Github size={18} />
            </motion.div>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id));
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <motion.h2 
               initial={{ x: -30, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               viewport={{ once: false, margin: "-100px" }}
               transition={{ duration: 0.6 }}
               className="text-4xl md:text-5xl font-black mb-2 font-sci-fi"
            >
              FEATURED <span className="text-cyan-400">PROJECTS</span>
            </motion.h2>
            <motion.p 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: false }}
               transition={{ delay: 0.2 }}
               className="text-slate-400 text-lg"
            >
                Real-world applications built with modern architecture.
            </motion.p>
          </div>
          <a href="https://github.com/devolt7" target="_blank" className="hidden md:flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300 transition-colors mt-4 md:mt-0 border-b border-cyan-400/30 pb-1 hover:border-cyan-400">
            View GitHub <Github size={16} />
          </a>
        </div>

        {/* Staggered Grid */}
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto min-h-[400px]"
        >
          {projects.length > 0 ? (
            projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} expanded={expandedId === project.id} onToggle={() => toggleExpand(project.id)} />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center text-center p-12 border border-slate-800 border-dashed rounded-xl bg-slate-900/50 text-slate-500">
                <div className="mb-4 p-4 bg-slate-800 rounded-full">
                    <SearchX size={32} className="text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-300 mb-2">No Projects Found</h3>
                <p>New projects are currently in development. Check back soon!</p>
            </div>
          )}
        </motion.div>
        
        <div className="mt-12 text-center md:hidden">
            <a href="https://github.com/devolt7" className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors border-b border-cyan-400/30 pb-1">
                View GitHub Profile
            </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
