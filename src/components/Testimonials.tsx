import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Sara T.",
      text: "An incredibly wonderful team, providing highly professional service in a clean environment! I felt completely at ease during my procedure.",
      rating: 5
    },
    {
      name: "Daniel M.",
      text: "The best dental clinic in Addis Ababa. Their attention to detail and patient comfort is unmatched. Highly recommend for cosmetic dentistry.",
      rating: 5
    },
    {
      name: "Helen K.",
      text: "Very professional and caring staff. The clinic is modern, spotless, and they really take the time to explain every step of the treatment.",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <motion.section 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-6 h-full overflow-hidden"
    >
      <h2 className="text-xl font-serif font-bold text-blue-950">Patient Feedback</h2>
      <div className="bg-blue-50 text-blue-950 p-8 md:p-10 rounded-3xl flex-1 flex flex-col justify-center relative overflow-hidden shadow-sm border border-blue-100 min-h-[320px]">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>
        <div className="flex text-yellow-400 mb-6 text-lg relative z-10">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
        </div>
        
        <div className="relative flex-1 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p className="italic text-lg md:text-xl font-serif leading-relaxed mb-8 max-w-lg text-blue-900">
                "{reviews[currentIndex].text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm text-white">
                  {reviews[currentIndex].name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-950 tracking-wide">{reviews[currentIndex].name}</p>
                  <p className="text-xs text-blue-600 mt-0.5">Verified Patient • Addis Ababa</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute -bottom-10 -right-10 text-blue-900 opacity-5 pointer-events-none">
          <svg width="200" height="200" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 18.866 19.883 22 16.017 22H14.017V21ZM1 21L1 18C1 16.8954 1.89543 16 3 16H6C6.55228 16 7 15.5523 7 15V9C7 8.44772 6.55228 8 6 8H3C1.89543 8 1 7.10457 1 6V5C1 3.89543 1.89543 3 3 3H6C8.20914 3 10 4.79086 10 7V15C10 18.866 6.86599 22 3 22H1V21Z"/></svg>
        </div>
      </div>
    </motion.section>
  );
}
