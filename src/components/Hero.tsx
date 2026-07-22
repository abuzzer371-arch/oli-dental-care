import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm border border-blue-50 flex flex-col lg:flex-row items-stretch"
    >
      <div className="flex-1 p-8 lg:p-16 flex flex-col justify-center relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-700 to-blue-400"></div>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="flex text-yellow-500 text-sm">★★★★★</div>
          <span className="text-xs font-bold text-blue-900/60 uppercase tracking-widest">4.9 Google Rating</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-blue-950 leading-tight mb-6"
        >
          Premium Dental Care.<br/><span className="text-blue-600">In Addis Ababa.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-slate-500 text-base md:text-lg mb-10 max-w-lg leading-relaxed"
        >
          Expert care. Modern technology. Confident smiles. Experience pain-free dentistry in a relaxing, professional environment.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <Link to="/contact" className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-blue-700/20">
            Book Appointment Today
          </Link>
          <a href="tel:+251942438888" className="border-2 border-yellow-400 text-blue-950 hover:bg-yellow-50 px-8 py-3.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all">
            <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg>
            +251 94 243 8888
          </a>
        </motion.div>
      </div>
      
      <div className="w-full lg:w-2/5 min-h-[300px] bg-blue-50 relative border-l border-blue-100 flex items-center justify-center overflow-hidden">
        <img 
          src="https://res.cloudinary.com/yx0ov7cu/image/upload/v1784698356/Screenshot_20260722_082951_Gallery_du7smz.jpg" 
          alt="Dental clinic interior" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-950/20 mix-blend-multiply"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/50"
        >
          <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">Location</p>
          <p className="text-sm text-blue-950 font-serif font-bold">Kenenisa Avenue, Addis Ababa</p>
        </motion.div>
      </div>
    </motion.section>
  );
}
