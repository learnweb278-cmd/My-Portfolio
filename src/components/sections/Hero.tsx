import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-28">
      {/* Immersive Animated Background Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-purple-600/15 blur-[120px] rounded-full animate-pulse transition-all duration-1000" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-blue-600/15 blur-[120px] rounded-full animate-pulse transition-all duration-1000 delay-500" />
        
        {/* Floating AI Chips */}
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[5%] px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-bold text-white/40 hidden xl:block"
        >
          AI-Generated Code
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[15%] px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-bold text-white/40 hidden xl:block"
        >
          WordPress Mastery
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Card - Immersive Style */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-16 backdrop-blur-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 blur-[80px] -z-10" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold mb-8 uppercase tracking-widest"
            >
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
              Available for new projects
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.05] mb-8 tracking-tight">
              AI & WordPress <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">websites</span> that actually ship.
            </h1>

            <p className="text-lg md:text-xl text-white/50 max-w-xl mb-12 leading-relaxed">
              I make AI & WordPress feel effortless. I build modern high-converting websites using AI tools and WordPress for businesses, creators, and brands.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/booking"
                className="px-10 py-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-bold shadow-2xl shadow-purple-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
              >
                Book a Service <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all"
              >
                View Services
              </Link>
            </div>
          </motion.div>

          {/* AI Tool Stack Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 h-full flex flex-col gap-6"
          >
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 flex-1 backdrop-blur-md">
              <h3 className="text-xs font-bold text-white/40 uppercase tracking-[0.2em] mb-6">Core AI Stack</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Google AI', code: 'GS', color: 'blue' },
                  { name: 'Claude AI', code: 'CL', color: 'orange' },
                  { name: 'Replit AI', code: 'RP', color: 'green' },
                  { name: 'Lovable', code: 'LV', color: 'pink' }
                ].map((tool) => (
                  <div key={tool.name} className="flex flex-col gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all group">
                    <div className={`w-10 h-10 bg-${tool.color}-500/20 rounded-xl flex items-center justify-center text-${tool.color}-400 font-bold group-hover:scale-110 transition-transform`}>
                      {tool.code}
                    </div>
                    <span className="text-sm font-semibold">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/10 to-blue-600/10 border border-white/10 rounded-[32px] p-8 flex items-center gap-4 group cursor-pointer hover:bg-white/5 transition-all">
               <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                 <Sparkles className="w-6 h-6 text-purple-400 group-hover:rotate-12 transition-transform" />
               </div>
               <div>
                 <h4 className="font-bold text-sm">Consultation</h4>
                 <p className="text-xs text-white/40">Free 15-min strategy session</p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
