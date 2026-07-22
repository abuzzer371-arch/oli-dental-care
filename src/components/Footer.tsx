import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-blue-100 pt-16 pb-8 border-t border-blue-900 shrink-0 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="https://res.cloudinary.com/yx0ov7cu/image/upload/v1784699086/Screenshot_20260722_084238_Gallery_igrpvb.jpg" 
                alt="Oli Dental Clinic Logo" 
                className="h-16 w-auto object-contain rounded-md bg-white p-1"
              />
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-blue-200 mt-2">
              Premium dental care in Addis Ababa. Expert dentists, modern technology, and confident smiles.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center hover:bg-blue-700 transition-colors text-white border border-blue-800">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center hover:bg-blue-700 transition-colors text-white border border-blue-800">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center hover:bg-blue-700 transition-colors text-white border border-blue-800">
                <Twitter size={18} />
              </a>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-bold text-white tracking-wide uppercase text-sm">Quick Links</h4>
            <nav className="flex flex-col gap-3 text-sm text-blue-200">
              <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
              <Link to="/about" className="hover:text-yellow-400 transition-colors">About Us</Link>
              <Link to="/services" className="hover:text-yellow-400 transition-colors">Our Services</Link>
              <Link to="/team" className="hover:text-yellow-400 transition-colors">Our Team</Link>
              <Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link>
            </nav>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-serif font-bold text-white tracking-wide uppercase text-sm">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-blue-200">
              <p className="flex items-start gap-2"><span className="text-yellow-400">📍</span> Kenenisa Avenue, Addis Ababa</p>
              <p className="flex items-center gap-2"><span className="text-yellow-400">📞</span> +251 94 243 8888</p>
              <p className="flex items-center gap-2"><span className="text-yellow-400">✉️</span> info@olidental.com</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-blue-900">
          <p className="text-[11px] text-blue-300 font-bold tracking-widest uppercase">© 2026 Oli Dental Clinic. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-[10px] text-blue-300 font-bold flex items-center gap-1">♿ WHEELCHAIR ACCESSIBLE</span>
            <span className="text-[10px] text-blue-300 font-bold flex items-center gap-1">🚗 FREE PARKING</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
