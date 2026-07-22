import { Sparkles, Smile, Stethoscope, Activity, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const services = [
    {
      icon: Sparkles,
      title: 'Cosmetic Dentistry',
      desc: 'Enhance your smile with our premium veneers and professional teeth bleaching treatments.',
      fullDesc: 'A beautiful smile is a powerful asset. Our cosmetic dentistry services are designed to address imperfections and give you the confidence you deserve. Using the latest techniques and materials, we provide comprehensive smile makeovers, including professional teeth whitening that removes stubborn stains, and ultra-thin, custom-made porcelain veneers that conceal chips, gaps, and discoloration.',
      tags: ['Porcelain Veneers', 'Professional Bleaching', 'Smile Design', 'Composite Bonding'],
      image: 'https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698002/6db012da6c2f885c3e67e6b69778fb4d_chbazj.jpg'
    },
    {
      icon: Smile,
      title: 'Orthodontic Treatment',
      desc: 'Straighten your teeth effectively with modern Invisalign aligners or traditional fixed braces.',
      fullDesc: 'Achieve a perfectly aligned smile with our customized orthodontic solutions. We offer options for patients of all ages, from traditional metal and ceramic fixed braces to clear, removable Invisalign aligners. Our orthodontic experts carefully evaluate your bite and jaw alignment to create a treatment plan that ensures not just straight teeth, but optimal oral function and long-term stability.',
      tags: ['Invisalign Clear Aligners', 'Fixed Metal Braces', 'Ceramic Braces', 'Retainers'],
      image: 'https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698003/15bc89c5259d07976e25c1a3fbcc30cf_niiwpb.jpg'
    },
    {
      icon: Stethoscope,
      title: 'General Dentistry',
      desc: 'Maintain optimal oral health with routine cleanings, fillings, and gentle root canal therapy.',
      fullDesc: 'Prevention is the foundation of a healthy smile. Our general dentistry services focus on maintaining your oral health and preventing future issues. We provide comprehensive oral exams, professional cleanings, and fluoride treatments. When issues arise, we offer tooth-colored fillings, gentle root canal therapy to save infected teeth, and routine extractions when necessary.',
      tags: ['Routine Checkups', 'Deep Cleaning', 'Root Canal Therapy', 'Tooth-Colored Fillings'],
      image: 'https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698004/6702d30ee54b7d5004b6afce9e0aaa30_ktsusw.jpg'
    },
    {
      icon: Activity,
      title: 'Dental Restorations',
      desc: 'Restore function and aesthetics with high-quality artificial teeth and durable crowns.',
      fullDesc: 'Missing or damaged teeth can affect your ability to eat, speak, and smile comfortably. Our restorative treatments are designed to rebuild your smile\'s strength and appearance. We specialize in high-quality Zirconia and E-Max crowns, durable bridges, and natural-looking artificial teeth (dentures and implants) that blend seamlessly with your natural smile.',
      tags: ['Zirconia Crowns', 'E-Max Crowns', 'Dental Bridges', 'Artificial Teeth (Dentures)'],
      image: 'https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698005/4e75c036daa54e83ee5e809faa5d0a19_yam05h.jpg'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 py-12 lg:py-20 flex flex-col gap-16 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl"
      >
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-blue-950 mb-6">Comprehensive Treatments</h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          From preventative care to complete smile makeovers, our premium services are tailored to your unique needs using the latest technology and techniques.
        </p>
      </motion.div>

      <div className="flex flex-col gap-16 lg:gap-24">
        {services.map((service, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`flex flex-col gap-8 lg:gap-16 lg:items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
          >
            <div className="flex-1 w-full relative">
              <div className="relative h-[300px] sm:h-[400px] lg:h-[450px] w-full rounded-3xl overflow-hidden shadow-xl border border-blue-50 group">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent mix-blend-multiply"></div>
                <div className="absolute top-6 right-6 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center text-blue-600 shadow-lg">
                  <service.icon strokeWidth={2} className="w-8 h-8" />
                </div>
              </div>
            </div>
            
            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-3xl font-serif font-bold text-blue-950 mb-4">{service.title}</h2>
              <p className="text-lg text-blue-600 font-medium mb-6">{service.desc}</p>
              <p className="text-slate-600 leading-relaxed mb-8">{service.fullDesc}</p>
              
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h4 className="font-bold text-blue-950 mb-4 text-sm uppercase tracking-wider">Key Procedures</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.tags.map((tag, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
                      <span className="text-sm font-medium text-slate-700">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-8">
                <Link to="/contact" className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-3.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-blue-700/20">
                  Book This Service
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
