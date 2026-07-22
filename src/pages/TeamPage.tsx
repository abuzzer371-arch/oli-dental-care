import { User, Award, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function TeamPage() {
  const team = [
    {
      name: "Dr. Amanuel Bekele",
      role: "Lead Orthodontist",
      desc: "Specializes in Invisalign and complex adult orthodontics. 15+ years of experience.",
      icon: Award
    },
    {
      name: "Dr. Sara Tadesse",
      role: "Cosmetic Dentist",
      desc: "Expert in smile design, veneers, and full mouth rehabilitation.",
      icon: Shield
    },
    {
      name: "Dr. Yonas Alemu",
      role: "Endodontist",
      desc: "Dedicated to pain-free root canal therapies and preserving natural teeth.",
      icon: User
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 py-12 lg:py-20 flex flex-col gap-12"
    >
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-3xl"
      >
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-blue-950 mb-6">Our Specialists</h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Meet the dedicated team of professionals committed to providing you with the highest standard of dental care.
        </p>
      </motion.div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {team.map((member, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx} 
            className="bg-white p-8 rounded-3xl border border-blue-50 shadow-sm flex flex-col gap-4 hover:shadow-lg hover:border-blue-100 transition-all"
          >
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-2">
              <member.icon strokeWidth={2} className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-serif text-blue-950">{member.name}</h3>
              <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mt-1">{member.role}</p>
            </div>
            <p className="text-slate-500 leading-relaxed mt-2">{member.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
