import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';
import { motion } from 'motion/react';
import { Mail, Phone, MessageSquare, MapPin, Send, Instagram, Twitter, Linkedin, Github, ChevronRight, ChevronDown } from 'lucide-react';
import { SERVICES } from '../constants/services';

const FAQS = [
  { q: "What is your typical project timeline?", a: "Most website projects take 3-5 weeks depending on complexity. E-commerce and LMS systems may take 6-8 weeks." },
  { q: "Do you provide website maintenance?", a: "Yes, I offer monthly maintenance packages covering security, backups, and regular updates." },
  { q: "Can you migrate my existing site?", a: "Absolutely. I specialize in seamless migrations with near-zero downtime." },
  { q: "Do you work with startups?", a: "I love working with startups! I provide scalable solutions that grow with your business." }
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', service: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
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
          formType: 'Detailed Contact'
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
      <section className="pt-40 pb-24 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 italic">Let's <span className="text-purple-500">Connect</span></h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and creative ideas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-purple-600 group-hover:border-purple-600 transition-all duration-300">
                    <Mail className="w-7 h-7 text-purple-400 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Email Me</h4>
                    <p className="text-xl font-bold">learnweb278@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                    <Phone className="w-7 h-7 text-blue-400 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">WhatsApp</h4>
                    <p className="text-xl font-bold">+1 (234) 567-890</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-green-600 group-hover:border-green-600 transition-all duration-300">
                    <MapPin className="w-7 h-7 text-green-400 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Location</h4>
                    <p className="text-xl font-bold">Global / Remote</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="font-bold text-lg">Follow My Work</h4>
                <div className="flex gap-4">
                  {[Github, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                    >
                      <Icon className="w-6 h-6" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Mini Map Placeholder */}
              <div className="h-48 rounded-3xl bg-white/5 border border-white/10 overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="flex items-center gap-2 text-gray-500 font-bold uppercase tracking-widest text-xs">
                     <MapPin className="w-4 h-4" /> Global Service Available
                   </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="p-8 md:p-12 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Your Name</label>
                        <input
                          required
                          type="text"
                          autoFocus
                          autoComplete="name"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-medium"
                          placeholder="John Doe"
                          value={formState.name}
                          onChange={(e) => setFormState({...formState, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Your Email</label>
                        <input
                          required
                          type="email"
                          autoComplete="email"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all font-medium"
                          placeholder="john@example.com"
                          value={formState.email}
                          onChange={(e) => setFormState({...formState, email: e.target.value})}
                        />
                      </div>
                    </div>

                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Interested Service</label>
                     <div className="relative">
                       <select
                         className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all appearance-none cursor-pointer pr-12 font-medium"
                         value={formState.service}
                         onChange={(e) => setFormState({...formState, service: e.target.value})}
                       >
                         <option value="" disabled className="bg-black">Select a Service</option>
                         {SERVICES.map(s => <option key={s.id} value={s.title} className="bg-black">{s.title}</option>)}
                       </select>
                       <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                         <ChevronDown className="w-5 h-5" />
                       </div>
                     </div>
                   </div>

                   <div className="space-y-2">
                     <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Message</label>
                     <textarea
                       required
                       rows={6}
                       className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none min-h-[150px] font-medium"
                       placeholder="How can I help you today?"
                       value={formState.message}
                       onChange={(e) => setFormState({...formState, message: e.target.value})}
                     />
                   </div>

                   <button
                     type="submit"
                     disabled={isSent}
                     className="w-full py-5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-xl shadow-purple-900/20 disabled:opacity-50"
                   >
                     {isSent ? (
                       <>Sent Successfully! <CheckCircle2 className="w-6 h-6" /></>
                     ) : (
                       <>Send Message <Send className="w-5 h-5 translate-x-1 -translate-y-1" /></>
                     )}
                   </button>
                </form>

                {/* Floating Decoration */}
                <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-20">
                  <MessageSquare className="w-32 h-32 rotate-12" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
             <h2 className="text-sm font-bold text-purple-500 uppercase tracking-[0.2em] mb-4">Common Questions</h2>
             <h3 className="text-4xl font-bold">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <details key={idx} className="group rounded-2xl bg-white/5 border border-white/5 transition-all open:bg-white/10">
                <summary className="list-none px-6 py-6 flex items-center justify-between cursor-pointer">
                  <span className="font-bold text-lg">{faq.q}</span>
                  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-open:rotate-180 transition-transform">
                    <ChevronRight className="w-5 h-4 rotate-90" />
                  </div>
                </summary>
                <div className="px-6 pb-6 text-gray-400 leading-relaxed font-medium">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
