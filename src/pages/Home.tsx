import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 flex flex-col gap-12 lg:gap-16">
      <Hero />
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-serif font-bold text-blue-950">Why Choose Us</h2>
        </div>
        <About />
      </div>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-serif font-bold text-blue-950">Our Expertise</h2>
        </div>
        <Services />
      </div>
      <div className="grid lg:grid-cols-12 gap-8 items-stretch flex-1 min-h-0">
        <div className="lg:col-span-5 flex flex-col h-full">
          <Testimonials />
        </div>
        <div className="lg:col-span-7 flex flex-col h-full">
          <Contact />
        </div>
      </div>
    </div>
  );
}
