import { Sparkles, Smile, Stethoscope, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Services() {
  const services = [
    {
      icon: Sparkles,
      title: 'Cosmetic Dentistry',
      desc: 'Enhance your smile with our premium veneers and professional teeth bleaching treatments.',
      tags: ['Veneers', 'Bleaching', 'Smile Design'],
      image: 'https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698002/6db012da6c2f885c3e67e6b69778fb4d_chbazj.jpg'
    },
    {
      icon: Smile,
      title: 'Orthodontic Treatment',
      desc: 'Straighten your teeth effectively with modern Invisalign aligners or traditional fixed braces.',
      tags: ['Invisalign', 'Fixed Braces', 'Retainers'],
      image: 'https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698003/15bc89c5259d07976e25c1a3fbcc30cf_niiwpb.jpg'
    },
    {
      icon: Stethoscope,
      title: 'General Dentistry',
      desc: 'Maintain optimal oral health with routine cleanings, fillings, and gentle root canal therapy.',
      tags: ['Cleaning', 'Filling', 'Root Canal'],
      image: 'https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698004/6702d30ee54b7d5004b6afce9e0aaa30_ktsusw.jpg'
    },
    {
      icon: Activity,
      title: 'Dental Restorations',
      desc: 'Restore function and aesthetics with high-quality artificial teeth and durable crowns.',
      tags: ['Zirconia', 'E-Max', 'Ceramic'],
      image: 'https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698005/4e75c036daa54e83ee5e809faa5d0a19_yam05h.jpg'
    }
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, idx) => {
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            key={idx} 
            className="bg-white rounded-3xl border border-blue-50 shadow-sm group hover:shadow-xl hover:border-blue-100 transition-all flex flex-col relative overflow-hidden"
          >
            <div className="h-48 w-full overflow-hidden relative mb-6">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent mix-blend-multiply"></div>
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                <service.icon strokeWidth={2} className="w-6 h-6" />
              </div>
            </div>
            <div className="px-6 pb-8 flex flex-col flex-1">
              <h4 className="font-serif font-bold text-blue-950 text-lg mb-3">{service.title}</h4>
              <p className="text-sm text-slate-500 mb-8 flex-1 leading-relaxed">
                {service.desc}
              </p>
              <Link to="/services" className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2 group-hover:text-blue-800 transition-colors mt-auto">
                Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
}
