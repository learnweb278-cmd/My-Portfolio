import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';
import Hero from '../components/sections/Hero';
import { SERVICES } from '../constants/services';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, Cpu, Globe, ShieldCheck, Sparkles, Send, Mail, MessageSquare } from 'lucide-react';
import Booking from './Booking';

export default function Home() {
  const [formState, setFormState] = useState({ name: '', email: '', service: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/xojrpnqg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...formState,
          formType: 'Home Contact'
        })
      });

      if (response.ok) {
        setIsSent(true);
        setFormState({ name: '', email: '', service: '', message: '' });
        setTimeout(() => setIsSent(false), 5000);
      } else {
        const data = await response.json();
        if (Object.hasOwn(data, 'errors')) {
          console.error('Formspree errors:', data.errors.map((error: any) => error.message).join(', '));
        }
      }
    } catch (error) {
      console.error('Submission error:', error);
    }
  };
  return (
    <PageTransition>
      <Hero />
      
      {/* Everything I offer - Services Grid */}
      <section id="services" className="py-24 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-purple-500 uppercase tracking-[0.3em] mb-4">Mastering the Digital Craft</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Everything I offer</h3>
            <p className="text-white/40 max-w-2xl mx-auto italic">
              I make AI & WordPress feel effortless. Here is the full list of solutions I provide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group p-8 rounded-[32px] bg-white/5 border border-white/10 hover:bg-white/[0.08] hover:border-purple-500/30 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-[40px] -z-10 group-hover:scale-150 transition-transform" />
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-purple-400" />
                </div>
                <h4 className="text-2xl font-bold mb-4 tracking-tight">{service.title}</h4>
                <p className="text-white/50 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2 text-[11px] text-white/30 uppercase tracking-widest font-bold">
                      <CheckCircle2 className="w-3 h-3 text-purple-500" /> {benefit}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors"
                >
                  Book Service <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full aspect-square bg-purple-600/20 blur-[100px] rounded-full" />
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000"
                alt="Ahmed Javed Professional"
                className="relative z-10 w-full h-auto rounded-[40px] border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-sm font-bold text-purple-500 uppercase tracking-[0.2em]">Meet Ahmed Javed</h2>
              <h3 className="text-4xl md:text-5xl font-bold leading-tight">
                Crafting Digital Excellence with AI & Precision
              </h3>
              <p className="text-lg text-gray-400 leading-relaxed">
                As a specialized AI-powered web developer and WordPress expert, I bridge the gap between cutting-edge technology and beautiful, functional design. My mission is to help business owners like you succeed in the digital landscape.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-1">AI-Driven Efficiency</h5>
                    <p className="text-sm text-gray-500">Leveraging Google AI Studio and Claude to build faster and smarter.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                    <Globe className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h5 className="font-bold mb-1">WordPress Masterclass</h5>
                    <p className="text-sm text-gray-500">From complex LMS systems to high-performing e-commerce stores.</p>
                  </div>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-flex px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-all gap-2 items-center"
              >
                Learn More About My Process <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Built right Section */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-sm font-bold text-purple-500 uppercase tracking-[0.2em] mb-4">Built right, on time, every time</h2>
          <h3 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight">Reliable Delivery & Quality</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'AI + WordPress Expert', desc: 'Deep technical knowledge specialized in these two powerful platforms.' },
              { title: 'Fast Delivery', desc: 'Optimized workflow ensuring your projects ship faster than ever.' },
              { title: 'Quality Code', desc: 'Bento-ready, high-performance, and pixel-perfect results.' },
              { title: 'Security First', desc: 'Bullet-proof protection and enterprise-grade hardening.' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-purple-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-xl mb-2">{item.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="portfolio" className="py-32 bg-[#050505] relative overflow-hidden border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold mb-6 uppercase tracking-widest"
            >
              <Sparkles className="w-3 h-3" /> Recent Successes
            </motion.div>
            <h3 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Built to <span className="text-gradient">Scale.</span></h3>
            <p className="text-white/40 max-w-2xl mx-auto text-lg">
              A selection of high-performance projects delivered with precision and AI innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { 
                title: 'Stellar Shop', 
                category: 'E-commerce Website', 
                img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800',
                desc: 'A premium property listing platform with AI-powered search.' 
              },
              { 
                title: 'LearnHub', 
                category: 'LMS Platform', 
                img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
                desc: 'Professional course platform for global certification.' 
              },
              { 
                title: 'Enterprise Hub', 
                category: 'Business Website', 
                img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
                desc: 'High-performance corporate site with custom automation.' 
              },
              { 
                title: 'Creativefolio', 
                category: 'Portfolio Website', 
                img: 'https://images.unsplash.com/photo-1545235617-9464d1bedec3?auto=format&fit=crop&q=80&w=800',
                desc: 'Ultra-fast personal brand site for a creative director.' 
              },
              { 
                title: 'BookSmart', 
                category: 'Booking System', 
                img: 'https://images.unsplash.com/photo-1435575653489-b0873ec954e2?auto=format&fit=crop&q=80&w=800',
                desc: 'Automated consultation and appointment system.' 
              }
            ].map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] border border-white/10 bg-white/5">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0 opacity-40 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                    <span className="text-purple-400 font-bold text-[10px] mb-3 uppercase tracking-[0.3em]">{project.category}</span>
                    <h4 className="text-3xl font-black text-white mb-4">{project.title}</h4>
                    <p className="text-white/60 text-sm leading-relaxed mb-6">{project.desc}</p>
                    <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center self-end cursor-pointer hover:bg-purple-500 hover:text-white transition-colors">
                      <ArrowRight className="w-5 h-5 -rotate-45" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section id="contact-booking" className="py-24 bg-[#050505] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold text-purple-500 uppercase tracking-[0.3em] mb-4">Launch Your Project</h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tight">Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Get Started?</span></h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Contact Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <MessageSquare className="w-40 h-40" />
              </div>
              
              <div className="mb-10">
                <h4 className="text-3xl font-bold mb-4">Send a Message</h4>
                <p className="text-white/40">Have a general inquiry or just want to say hi? Drop me a line below.</p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-6 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block">Full Name</label>
                    <input
                      required
                      type="text"
                      autoFocus
                      autoComplete="name"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all font-medium"
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block">Email Address</label>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all font-medium"
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block">How can I help?</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none transition-all resize-none min-h-[120px] font-medium"
                    placeholder="Tell me more about your requirements..."
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSent}
                  className="w-full py-5 rounded-[20px] bg-white text-black font-bold text-lg hover:bg-purple-50 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                >
                  {isSent ? (
                    <>Message Sent <CheckCircle2 className="w-6 h-6 text-green-600" /></>
                  ) : (
                    <>Send Message <Send className="w-5 h-5" /></>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Booking Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 rounded-[40px] bg-gradient-to-br from-purple-600/10 to-blue-600/10 border border-purple-500/20 backdrop-blur-xl relative overflow-hidden"
            >
              <div className="mb-10">
                <h4 className="text-3xl font-bold mb-4">Book a Strategy Call</h4>
                <p className="text-white/40">Ready to dive deeper? Schedule a detailed consultation for your next big thing.</p>
              </div>

              <Booking embedded={true} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-purple-500 uppercase tracking-[0.2em] mb-4">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-bold">What Happy Clients Say</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Miller', role: 'Business Owner', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', text: 'Ahmed transformed our outdated site into a modern masterpiece. The speed optimization alone was worth every penny.' },
              { name: 'James Chen', role: 'SaaS Founder', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', text: 'Absolute expert in AI tools and WordPress. He understood our complex requirements immediately and delivered on time.' },
              { name: 'Elena Rodriguez', role: 'Author', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=150', text: 'The booking system he built for me is flawless. Highly recommend his services for anyone looking for premium work.' }
            ].map((t, idx) => (
              <motion.div
                key={idx}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 group hover:border-purple-500/30 transition-all"
              >
                <p className="text-gray-400 italic mb-8">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border border-white/10 group-hover:scale-110 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-bold text-white text-sm">{t.name}</h5>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto rounded-[40px] p-12 md:p-20 bg-gradient-to-r from-purple-600/80 to-blue-600/80 backdrop-blur-xl relative overflow-hidden text-center">
           <div className="absolute top-0 right-0 p-8">
             <Sparkles className="w-24 h-24 text-white/10 rotate-12" />
           </div>
           
           <h2 className="relative z-10 text-4xl md:text-6xl font-bold mb-8 italic">Ready to build your dream website?</h2>
           <p className="relative z-10 text-xl text-white/80 mb-12 max-w-2xl mx-auto">
             Let's collaborate and create something extraordinary. Book your consultation today.
           </p>
           
           <div className="relative z-10 flex flex-wrap justify-center gap-6">
             <Link
               to="/booking"
               className="px-8 py-4 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform"
             >
               Book Now
             </Link>
             <Link
               to="/contact"
               className="px-8 py-4 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 transition-all font-bold"
             >
               Contact Me
             </Link>
           </div>
        </div>
      </section>
    </PageTransition>
  );
}
