import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, CheckCircle2, ChevronRight, ChevronLeft, ChevronDown, Sparkles } from 'lucide-react';
import { SERVICES } from '../constants/services';
import { cn } from '../lib/utils';

interface SuccessMessageProps {
  formData: any;
  embedded: boolean;
}

const SuccessMessage = ({ formData, embedded }: SuccessMessageProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className={cn(
      "max-w-xl w-full p-12 rounded-[40px] bg-white/5 border border-white/10 text-center mx-auto",
      !embedded && "mt-40"
    )}
  >
    <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-8">
      <CheckCircle2 className="w-10 h-10 text-green-400" />
    </div>
    <h2 className="text-4xl font-bold mb-4">Booking Request Received!</h2>
    <p className="text-gray-400 mb-8">
      Thank you, {formData.name}. Ahmed will review your project details and get back to you within 24 hours.
    </p>
    <button
      onClick={() => window.location.href = '/'}
      className="px-8 py-4 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform"
    >
      Back to Home
    </button>
  </motion.div>
);

interface FormContentProps {
  embedded: boolean;
  step: number;
  formData: any;
  setFormData: (data: any) => void;
  nextStep: () => void;
  prevStep: () => void;
  handleSubmit: (e: React.FormEvent) => Promise<void>;
}

const FormContent = ({ 
  embedded, 
  step, 
  formData, 
  setFormData, 
  nextStep, 
  prevStep, 
  handleSubmit 
}: FormContentProps) => (
  <div className={cn(
    "rounded-[40px] bg-white/5 border border-white/10 p-8 md:p-12 relative overflow-hidden backdrop-blur-xl",
    embedded && "p-0 border-none bg-transparent backdrop-blur-none"
  )}>
    {/* Progress Bar */}
    <div className="flex gap-2 mb-12">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className={cn(
            'h-1.5 flex-1 rounded-full transition-all duration-500',
            step >= i ? 'bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]' : 'bg-white/10'
          )}
        />
      ))}
    </div>

    <form onSubmit={handleSubmit}>
      <AnimatePresence mode="popLayout">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold mb-8 font-serif">Basic Information</h3>
            <div className="grid grid-cols-1 gap-6">
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(v: string) => setFormData({ ...formData, name: v })}
                required
                autoFocus
                autoComplete="name"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(v: string) => setFormData({ ...formData, email: v })}
                  required
                  autoComplete="email"
                />
                <Input
                  label="Phone Number"
                  placeholder="+1 (234) 567-890"
                  value={formData.phone}
                  onChange={(v: string) => setFormData({ ...formData, phone: v })}
                  autoComplete="tel"
                />
              </div>
              <Select
                label="Website Type"
                options={['Business', 'E-commerce', 'Portfolio', 'LMS', 'Personal', 'Other']}
                value={formData.websiteType}
                onChange={(v: string) => setFormData({ ...formData, websiteType: v })}
              />
            </div>
            <div className="flex justify-end pt-8">
              <button
                type="button"
                onClick={nextStep}
                disabled={!formData.name || !formData.email}
                className="px-8 py-4 rounded-full bg-purple-600 text-white font-bold inline-flex items-center gap-2 hover:bg-purple-500 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 shadow-lg shadow-purple-500/20"
              >
                Next Step <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold mb-8 font-serif">Project Details</h3>
            <Select
              label="Primary Service Needed"
              options={SERVICES.map(s => s.title)}
              value={formData.service}
              onChange={(v: string) => setFormData({ ...formData, service: v })}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Budget Range ($)"
                options={['< 1k', '1k - 3k', '3k - 5k', '5k - 10k', '10k+']}
                value={formData.budget}
                onChange={(v: string) => setFormData({ ...formData, budget: v })}
              />
              <Select
                label="Preferred Timeline"
                options={['Urgent (1-2 weeks)', 'Standard (3-4 weeks)', 'Long Term (1-2 months)', 'Not Sure']}
                value={formData.timeline}
                onChange={(v: string) => setFormData({ ...formData, timeline: v })}
              />
            </div>
            <Textarea
              label="Project Description"
              placeholder="Tell Ahmed about your project goals, inspiration, and requirements..."
              value={formData.description}
              onChange={(v: string) => setFormData({ ...formData, description: v })}
              rows={6}
              autoFocus
            />
            <div className="flex justify-between pt-8">
              <button
                type="button"
                onClick={prevStep}
                className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 transition-all font-bold inline-flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" /> Previous
              </button>
              <button
                type="button"
                onClick={nextStep}
                className="px-8 py-4 rounded-full bg-purple-600 text-white font-bold inline-flex items-center gap-2 hover:bg-purple-500 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-purple-500/20"
              >
                Last Step <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold mb-8 italic">Final Review</h3>
            
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <span className="text-gray-500">Name</span>
                <span className="text-white font-bold">{formData.name}</span>
                <span className="text-gray-500">Service</span>
                <span className="text-white font-bold">{formData.service || 'Not Selected'}</span>
                <span className="text-gray-500">Budget</span>
                <span className="text-white font-bold">{formData.budget || 'Not Selected'}</span>
              </div>
              <p className="text-sm text-gray-400 p-4 rounded-xl bg-black/30">
                {formData.description || 'No project description provided.'}
              </p>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
              <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
              <p className="text-sm text-blue-100">
                By submitting this, you acknowledge that Ahmed will reach out via email to schedule a 15-minute discovery call.
              </p>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={prevStep}
                className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 transition-all font-bold inline-flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" /> Previous
              </button>
              <button
                type="submit"
                className="px-12 py-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold inline-flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-purple-900/20"
              >
                Confirm Booking
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  </div>
);

export default function Booking({ embedded = false }: { embedded?: boolean }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    websiteType: '',
    service: '',
    budget: '',
    description: '',
    timeline: '',
    date: ''
  });

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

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
          ...formData,
          formType: 'Project Booking'
        })
      });

      if (response.ok) {
        setSubmitted(true);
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

  if (submitted) {
    return embedded ? <SuccessMessage formData={formData} embedded={embedded} /> : (
      <PageTransition>
        <section className="pt-40 pb-24 flex items-center justify-center px-6">
          <SuccessMessage formData={formData} embedded={embedded} />
        </section>
      </PageTransition>
    );
  }

  const renderFormContent = () => (
    <FormContent 
      embedded={embedded}
      step={step}
      formData={formData}
      setFormData={setFormData}
      nextStep={nextStep}
      prevStep={prevStep}
      handleSubmit={handleSubmit}
    />
  );

  if (embedded) {
    return renderFormContent();
  }

  return (
    <PageTransition>
      <section className="pt-40 pb-24 px-6 overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Info Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Book Your <span className="text-purple-500">Premium</span> Experience</h1>
              <p className="text-gray-400 leading-relaxed">
                Start your journey towards a high-converting digital presence. Complete the form to secure your spot in Ahmed's production calendar.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Clock, title: '24h Response', desc: 'Fast initial consultation.' },
                { icon: ShieldCheck, title: 'Secure Process', desc: 'Full transparency & privacy.' },
                { icon: Sparkles, title: 'AI Enhanced', desc: 'Smarter workflows included.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">{item.title}</h5>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-white/10">
              <h4 className="font-bold mb-4">Why Book Now?</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Ahmed takes only a limited number of projects per month to ensure the highest quality and attention to detail for every client.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-8">
            {renderFormContent()}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function Input({ label, type = 'text', placeholder, value, onChange, required, autoFocus, autoComplete }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block mb-1.5">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        autoFocus={autoFocus}
        autoComplete={autoComplete}
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-600 focus:border-purple-500 outline-none focus:ring-1 focus:ring-purple-500/50 transition-all font-medium"
      />
    </div>
  );
}

function Select({ label, options, value, onChange }: any) {
  return (
    <div className="space-y-2 relative">
      <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block mb-1.5">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-purple-500 outline-none focus:ring-1 focus:ring-purple-500/50 transition-all font-medium appearance-none cursor-pointer pr-12"
        >
          <option value="" disabled className="bg-black">Select an option</option>
          {options.map((opt: string) => (
            <option key={opt} value={opt} className="bg-black">{opt}</option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

function Textarea({ label, placeholder, value, onChange, rows, autoFocus }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] block mb-1.5">{label}</label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        autoFocus={autoFocus}
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-600 focus:border-purple-500 outline-none focus:ring-1 focus:ring-purple-500/50 transition-all font-medium resize-none min-h-[150px]"
      />
    </div>
  );
}

function ShieldCheck(props: any) {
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
