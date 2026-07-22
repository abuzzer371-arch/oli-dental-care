import About from '../components/About';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 py-12 lg:py-20 flex flex-col gap-12">
      <div className="max-w-3xl">
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-blue-950 mb-6">A Standard of Excellence in Dental Care</h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Founded on the principles of integrity and patient comfort, Oli Dental Clinic provides world-class dental services in the heart of Addis Ababa.
        </p>
      </div>
      <About />
    </div>
  );
}
