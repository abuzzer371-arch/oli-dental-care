import { Shield, Heart, Award, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import clinicImage from '../assets/images/dental_clinic_room_1784699820463.jpg';

export default function About() {
  const values = [
    { icon: Shield, title: 'Integrity', desc: 'Honest assessments and transparent treatment plans tailored to your needs.' },
    { icon: Heart, title: 'Comfort', desc: 'A relaxing, welcoming environment designed for entirely pain-free care.' },
    { icon: Award, title: 'Quality', desc: 'State-of-the-art dental equipment and world-class premium materials.' },
    { icon: CheckCircle, title: 'Trust', desc: 'Building long-lasting, meaningful relationships with our patients.' }
  ];

  return (
    <section className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="h-full min-h-[400px] lg:min-h-[550px] w-full rounded-3xl overflow-hidden shadow-xl relative"
      >
        <img src={clinicImage} alt="Modern Dental Clinic Room" className="w-full h-full object-cover absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 sm:p-8 w-full">
           <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
             <div className="flex items-start gap-4">
               <div className="mt-1 text-blue-600"><CheckCircle className="w-6 h-6" /></div>
               <div>
                 <h4 className="font-serif font-bold text-lg text-blue-950 mb-1">Patient-First Facility</h4>
                 <p className="text-sm text-slate-600 leading-relaxed">
                   Fully wheelchair accessible with ample parking. Enjoy our premium lounge while you wait.
                 </p>
               </div>
             </div>
           </div>
        </div>
      </motion.div>
      
      <div className="flex flex-col gap-8 h-full justify-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <h2 className="text-3xl font-serif font-bold text-blue-950 mb-4">Why Choose Us</h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-2">
            At <strong className="text-blue-900 font-serif font-semibold">Oli Dental Clinic</strong>, we believe your smile is your greatest asset. Our modern clinic in Addis Ababa is equipped with advanced technology to provide exceptional care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {values.map((val, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx} 
              className="bg-white p-6 rounded-3xl border border-blue-50 shadow-sm flex flex-col hover:shadow-md hover:border-blue-100 transition-all"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-700 mb-4">
                <val.icon className="w-6 h-6" strokeWidth={2} />
              </div>
              <h3 className="font-serif font-bold text-lg text-blue-950 mb-2">{val.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
