import { Building2 } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Side: Text Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-sm font-bold tracking-widest text-brand-yellow uppercase mb-3">About Us</h2>
            <h3 className="text-3xl md:text-5xl text-brand-navy mb-8">Your Trusted Roofing Partners.</h3>
            
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                At Marina Roofing, we proudly serve homeowners and businesses throughout the Los Angeles area with reliable, high-quality roofing services. With years of hands-on experience, our team is committed to delivering durable solutions, honest communication, and workmanship you can trust.
              </p>
              <p>
                Whether it’s repairs, replacements, or new installations, we approach every project with attention to detail and a focus on long-lasting results. At Marina Roofing, our goal is simple: protect your property and give you peace of mind with a roof built to last.
              </p>
            </div>
            
            <div className="mt-10">
              <a href="#services" className="btn-outline">
                Explore Our Services
              </a>
            </div>
          </div>

          {/* Right Side: Visual/Graphic */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute inset-0 bg-pattern-hex opacity-5 rounded-3xl"></div>
            <div className="bg-brand-light p-10 md:p-16 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-brand-navy rounded-full flex items-center justify-center mb-6 shadow-md">
                <Building2 size={32} className="text-brand-yellow" />
              </div>
              <h4 className="text-2xl font-bold text-brand-navy mb-4">Built on Trust & Quality</h4>
              <p className="text-gray-600 max-w-sm">
                We handle every project as if it were our own home, ensuring flawless execution from start to finish.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
