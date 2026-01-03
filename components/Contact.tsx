import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Github, Linkedin, FileText, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const SocialItem = ({ href, icon: Icon, text, color }: { href: string, icon: any, text: string, color: string }) => (
    <motion.a 
        href={href} 
        target="_blank"
        className="flex items-center gap-4 text-slate-300 group"
        whileHover={{ x: 10 }}
    >
       <motion.div 
         className={`w-12 h-12 bg-slate-900 border border-slate-700 rounded-lg flex items-center justify-center text-${color} group-hover:border-${color} group-hover:shadow-[0_0_10px_rgba(var(--color),0.2)] transition-all relative overflow-hidden`}
         whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
       >
         <motion.div
           whileHover={{ y: [0, -5, 0], transition: { repeat: Infinity, duration: 0.5 } }}
         >
             <Icon size={24} />
         </motion.div>
       </motion.div>
       <span className={`font-bold font-mono group-hover:text-${color} transition-colors`}>{text}</span>
    </motion.a>
  );

  const FooterLink = ({ href, icon: Icon }: { href: string, icon: any }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 hover:text-cyan-400 hover:bg-slate-800 rounded-full transition-all">
        <Icon size={18} />
    </a>
  );

  return (
    <section id="contact" className="py-20 relative z-10 mb-0">
      <div className="container mx-auto px-6">
        <div className="glass-card rounded-2xl p-8 md:p-12 max-w-5xl mx-auto shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden border border-slate-700">
          
          {/* Decorative Glows */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

          <div className="grid md:grid-cols-2 gap-12 relative z-10">
            <div>
              <motion.h2 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 className="text-4xl font-black mb-6 font-sci-fi"
              >
                LET'S <span className="text-cyan-500">CONNECT</span>
              </motion.h2>
              <p className="text-slate-400 text-lg mb-8">
                Open to internships, projects, and meaningful tech discussions. Let’s build something impactful together.
              </p>

              <div className="space-y-6">
                <SocialItem href="mailto:workfordevkant@gmail.com" icon={Mail} text="workfordevkant@gmail.com" color="cyan-400" />
                <SocialItem href="https://github.com/devolt7" icon={Github} text="github.com/devolt7" color="white" />
                <SocialItem href="https://www.linkedin.com/in/devolt7/" icon={Linkedin} text="linkedin.com/in/devolt7" color="blue-400" />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-cyan-400 mb-2 ml-1 uppercase tracking-widest font-sci-fi">Identity</label>
                <motion.input
                  whileFocus={{ scale: 1.01, borderColor: "#22d3ee", boxShadow: "0 0 10px rgba(34,211,238,0.2)" }}
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-6 py-4 text-white focus:outline-none transition-all placeholder-slate-600"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-cyan-400 mb-2 ml-1 uppercase tracking-widest font-sci-fi">Frequency</label>
                <motion.input
                  whileFocus={{ scale: 1.01, borderColor: "#22d3ee", boxShadow: "0 0 10px rgba(34,211,238,0.2)" }}
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-6 py-4 text-white focus:outline-none transition-all placeholder-slate-600"
                  placeholder="Your Email Address"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-cyan-400 mb-2 ml-1 uppercase tracking-widest font-sci-fi">Transmission</label>
                <motion.textarea
                  whileFocus={{ scale: 1.01, borderColor: "#22d3ee", boxShadow: "0 0 10px rgba(34,211,238,0.2)" }}
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-6 py-4 text-white focus:outline-none transition-all resize-none placeholder-slate-600"
                  placeholder="Briefly describe your idea, opportunity, or message..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className={`w-full py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all border border-transparent ${
                    isSuccess 
                    ? 'bg-emerald-600 text-white shadow-emerald-500/30' 
                    : 'bg-slate-900 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                }`}
              >
                {isSubmitting ? (
                   <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : isSuccess ? (
                   <div className="flex items-center gap-2">
                       <span>Message Received</span>
                       <span className="bg-white/20 p-1 rounded-full"><Send size={12} /></span>
                   </div>
                ) : (
                   <>SEND MESSAGE 🚀</>
                )}
              </motion.button>
            </form>
          </div>
        </div>
        
        {/* IMPROVED FOOTER */}
        <div className="mt-20 pt-10 border-t border-slate-800/50 flex flex-col items-center text-center">
             
             {/* Quick Links */}
             <div className="flex items-center gap-4 mb-6">
                <FooterLink href="https://github.com/devolt7" icon={Github} />
                <FooterLink href="https://www.linkedin.com/in/devolt7/" icon={Linkedin} />
                <FooterLink href="/resume.pdf" icon={FileText} />
             </div>

             <div className="max-w-md mx-auto mb-6">
                <p className="text-slate-500 text-sm font-light">
                    Built with <span className="text-cyan-500/70 font-medium">performance</span>, <span className="text-blue-500/70 font-medium">scalability</span>, and attention to detail.
                </p>
             </div>

            <div className="text-slate-600 font-mono text-xs flex flex-col md:flex-row gap-4 items-center">
                <p>© {new Date().getFullYear()} Devkant Prajapati. All rights reserved.</p>
                <div className="hidden md:block w-1 h-1 bg-slate-700 rounded-full"></div>
                <p className="flex items-center gap-2">SYSTEM STATUS: <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> <span className="text-green-500/80">ONLINE</span></p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;