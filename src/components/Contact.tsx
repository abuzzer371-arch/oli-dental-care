import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      id="contact" 
      className="bg-white rounded-3xl border border-blue-50 shadow-sm p-6 lg:p-10 flex flex-col gap-8 h-full"
    >
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div>
          <h2 className="text-2xl font-serif font-bold text-blue-950 mb-2">Book an Appointment</h2>
          <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">Mon-Sat: 9:00 AM - 6:30 PM</p>
        </div>
        <div className="sm:text-right text-[11px] text-slate-500 font-medium">
          <p className="text-sm font-bold text-blue-950">+251 94 243 8888</p>
          <p>Kenenisa Avenue, Addis Ababa</p>
        </div>
      </div>
      
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-1 flex flex-col items-center justify-center text-center py-12"
          >
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
            <h5 className="font-serif font-bold text-blue-950 text-2xl mb-2">Message Sent</h5>
            <p className="text-slate-500 text-sm">We'll get back to you shortly to confirm your appointment.</p>
          </motion.div>
        ) : (
          <motion.form 
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1" 
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-blue-900 uppercase tracking-wide">Full Name *</label>
              <input required type="text" placeholder="John Doe" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-blue-900 uppercase tracking-wide">Email Address <span className="text-slate-400 font-normal lowercase">(optional)</span></label>
              <input type="email" placeholder="john@example.com" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-blue-900 uppercase tracking-wide">Phone Number *</label>
              <input required type="tel" placeholder="+251 9X XXX XXXX" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-blue-900 uppercase tracking-wide">Service Required *</label>
              <select required defaultValue="" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all text-slate-700">
                <option value="" disabled>Select a service...</option>
                <option value="General Checkup">General Checkup</option>
                <option value="Cosmetic Dentistry">Cosmetic Dentistry</option>
                <option value="Orthodontics">Orthodontics</option>
                <option value="Other / Not Sure">Other / Not Sure</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-blue-900 uppercase tracking-wide">Preferred Date *</label>
              <input required type="date" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all text-slate-700" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-blue-900 uppercase tracking-wide">Preferred Time *</label>
              <input required type="time" className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all text-slate-700" />
            </div>
            <div className="flex flex-col gap-1.5 col-span-1 md:col-span-2">
              <label className="text-[11px] font-bold text-blue-900 uppercase tracking-wide">Additional Message</label>
              <textarea placeholder="Tell us about your dental needs..." className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm resize-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all min-h-[100px]"></textarea>
            </div>
            <button type="submit" className="col-span-1 md:col-span-2 bg-blue-700 text-white font-bold py-3.5 rounded-xl text-sm transition-colors hover:bg-blue-800 shadow-lg shadow-blue-700/20 mt-2">
              Confirm Appointment
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
