import PageTransition from '../components/PageTransition';
import { SERVICES } from '../constants/services';
import Booking from './Booking';
import { motion } from 'motion/react';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function ServiceBooking() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 relative overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Side: Services List */}
          <div className="space-y-12">
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold mb-6 uppercase tracking-widest"
              >
                <Sparkles className="w-3 h-3" /> Select Your Solution
              </motion.div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8">
                All-in-One <span className="text-gradient">Services.</span>
              </h1>
              <p className="text-white/40 text-xl leading-relaxed max-w-lg mb-12">
                I make AI & WordPress feel effortless. Choose your solution and start your journey toward a better digital presence.
              </p>
            </div>

            <div className="space-y-6 max-h-[800px] overflow-y-auto pr-4 custom-scrollbar">
              {SERVICES.map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all flex gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{service.title}</h4>
                    <p className="text-sm text-white/40 mb-4">{service.description}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                       {service.benefits.slice(0, 2).map((benefit, bIdx) => (
                         <span key={bIdx} className="flex items-center gap-2 text-[10px] text-white/30 font-bold uppercase tracking-widest">
                           <CheckCircle2 className="w-3 h-3 text-purple-500" /> {benefit}
                         </span>
                       ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Booking Form (Reusing components logic from Booking.tsx but simplified if needed) */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12 backdrop-blur-xl relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[80px] -z-10" />
               <h2 className="text-3xl font-bold mb-8">Start Your Project</h2>
               <Booking embedded={true} />
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
