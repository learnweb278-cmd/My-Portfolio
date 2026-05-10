import PageTransition from '../components/PageTransition';
import { SERVICES } from '../constants/services';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Services() {
  return (
    <PageTransition>
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            Premium <span className="text-purple-500">Digital</span> Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            From high-converting WordPress sites to advanced AI-integrated solutions, I provide a full suite of services to scale your online presence.
          </motion.p>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group p-8 rounded-[32px] bg-white/5 border border-white/10 hover:bg-white/[0.08] hover:border-purple-500/30 transition-all flex flex-col h-full"
              >
                <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <service.icon className="w-9 h-9 text-purple-400" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed flex-grow">
                  {service.description}
                </p>
                
                <div className="space-y-4 mb-8 pt-6 border-t border-white/5">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Key Benefits</h4>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-3 text-sm text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" /> {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-between px-6 py-4 rounded-2xl bg-white/5 hover:bg-purple-600 hover:text-white transition-all font-bold group/btn"
                >
                  Book This Service
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-24 bg-purple-600/10 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <blockquote className="text-3xl md:text-5xl font-serif italic text-white/90 leading-tight">
            "My goal is to build digital assets that live and breathe your brand, not just another website in the crowd."
          </blockquote>
          <cite className="block mt-8 text-purple-400 font-bold tracking-widest uppercase not-italic">— Ahmed Javed</cite>
        </div>
      </section>
    </PageTransition>
  );
}
