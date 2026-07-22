import Contact from '../components/Contact';

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 py-12 lg:py-20 flex flex-col gap-12">
      <div className="max-w-3xl">
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-blue-950 mb-6">Get In Touch</h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Ready to restore your smile? Contact us to schedule your appointment or ask any questions about our services.
        </p>
      </div>
      <div className="w-full max-w-4xl">
        <Contact />
      </div>
    </div>
  );
}
