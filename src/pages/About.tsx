import PageTransition from '../components/PageTransition';
import { motion } from 'motion/react';
import { Cpu, Terminal, Users, Award, ShieldCheck, Zap } from 'lucide-react';

export default function About() {
  return (
    <PageTransition>
      <section className="pt-40 pb-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-5xl md:text-7xl font-black leading-tight tracking-tight"
              >
                I make AI & WordPress feel <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">effortless.</span>
              </motion.h1>
              <p className="text-xl text-gray-400 leading-relaxed max-w-xl">
                Hi, I'm Ahmed Javed. I specialize in building next-generation websites that don't just look good—they actually ship. With a focus on AI integration and WordPress excellence, I help brands dominate their industry.
              </p>
              
              <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/10">
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">250+</h4>
                  <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">Projects Delivered</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">98%</h4>
                  <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">Client Satisfaction</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-600/20 blur-[80px] rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-600/20 blur-[80px] rounded-full" />
              <img
                src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=1000"
                alt="Ahmed Javed"
                className="relative z-10 w-full aspect-square object-cover rounded-[50px] border border-white/20 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-purple-500 uppercase tracking-[0.2em] mb-4">Core Competencies</h2>
            <h3 className="text-4xl md:text-6xl font-bold">Technical Expertise</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                <Cpu className="w-8 h-8 text-purple-400" />
              </div>
              <h4 className="text-2xl font-bold">AI Integration</h4>
              <p className="text-gray-400 leading-relaxed">
                Expert in AI-powered development workflows. I use Claude, Google AI Studio, and Replit to accelerate building and optimize code quality.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                <Terminal className="w-8 h-8 text-blue-400" />
              </div>
              <h4 className="text-2xl font-bold">Full-Stack Dev</h4>
              <p className="text-gray-400 leading-relaxed">
                Mastery in React, Tailwind CSS, and headless WordPress solutions. I build scalable architectures for any business size.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center">
                <Award className="w-8 h-8 text-green-400" />
              </div>
              <h4 className="text-2xl font-bold">WordPress Pro</h4>
              <p className="text-gray-400 leading-relaxed">
                From Elementor to custom dynamic themes. I specialize in high-performance WordPress builds that drive results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 text-center">Work Experience</h2>
          
          <div className="space-y-12">
            {[
              { year: '2023 - Present', title: 'Senior AI Web Developer', company: 'Self Employed', desc: 'Leading high-end digital transformations using AI-enhanced workflows.' },
              { year: '2021 - 2023', title: 'WordPress & Elementor Expert', company: 'Digital Agency', desc: 'Built 100+ websites for diverse international clients with focus on SEO and speed.' },
              { year: '2019 - 2021', title: 'Web Developer', company: 'Tech Solutions Inc.', desc: 'Focused on UI/UX development and front-end optimization.' }
            ].map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-white/10"
              >
                <div className="absolute top-0 left-0 -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500" />
                <span className="text-purple-400 font-bold text-sm mb-2 block">{exp.year}</span>
                <h4 className="text-2xl font-bold mb-1">{exp.title}</h4>
                <p className="text-gray-300 font-semibold mb-4">{exp.company}</p>
                <p className="text-gray-500">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Me */}
      <section className="py-24 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center">
            <Users className="w-12 h-12 text-purple-400 mb-6" />
            <h5 className="text-xl font-bold mb-2">Dedicated Support</h5>
            <p className="text-gray-500">I don’t just build; I partner with you for long-term success.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <ShieldCheck className="w-12 h-12 text-blue-400 mb-6" />
            <h5 className="text-xl font-bold mb-2">Security First</h5>
            <p className="text-gray-500">Your data and website are protected with the highest standards.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Zap className="w-12 h-12 text-yellow-400 mb-6" />
            <h5 className="text-xl font-bold mb-2">Performance Driven</h5>
            <p className="text-gray-500">Bespoke optimizations for blazing fast speeds.</p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
