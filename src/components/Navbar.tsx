import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-20 bg-white border-b border-blue-50 shrink-0 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="https://res.cloudinary.com/yx0ov7cu/image/upload/v1784699086/Screenshot_20260722_084238_Gallery_igrpvb.jpg" 
              alt="Oli Dental Clinic Logo" 
              className="h-12 w-auto object-contain rounded-md"
            />
          </Link>
          
          <nav className="hidden md:flex gap-8 text-sm font-bold text-blue-950">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-blue-600 transition-colors">About Us</Link>
            <Link to="/services" className="hover:text-blue-600 transition-colors">Services</Link>
            <Link to="/team" className="hover:text-blue-600 transition-colors">Our Team</Link>
            <Link to="/contact" className="hover:text-blue-600 transition-colors">Contact</Link>
          </nav>

          <div className="hidden md:flex items-center">
            <Link to="/contact" className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md shadow-blue-700/20">
              Book Appointment
            </Link>
          </div>

          <button className="md:hidden text-blue-900 p-2 hover:bg-blue-50 rounded-lg transition-colors" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-blue-50 py-4 px-4 shadow-xl absolute w-full left-0 z-40"
        >
          <div className="flex flex-col gap-2">
            <Link to="/" className="text-blue-950 hover:bg-blue-50 hover:text-blue-700 px-4 py-3 rounded-lg font-bold transition-colors" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" className="text-blue-950 hover:bg-blue-50 hover:text-blue-700 px-4 py-3 rounded-lg font-bold transition-colors" onClick={() => setIsOpen(false)}>About Us</Link>
            <Link to="/services" className="text-blue-950 hover:bg-blue-50 hover:text-blue-700 px-4 py-3 rounded-lg font-bold transition-colors" onClick={() => setIsOpen(false)}>Services</Link>
            <Link to="/team" className="text-blue-950 hover:bg-blue-50 hover:text-blue-700 px-4 py-3 rounded-lg font-bold transition-colors" onClick={() => setIsOpen(false)}>Our Team</Link>
            <Link to="/contact" className="text-blue-950 hover:bg-blue-50 hover:text-blue-700 px-4 py-3 rounded-lg font-bold transition-colors" onClick={() => setIsOpen(false)}>Contact</Link>
            <div className="pt-2">
              <Link to="/contact" className="block w-full bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-bold text-center transition-colors shadow-md" onClick={() => setIsOpen(false)}>
                Book Appointment
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
