import { useState } from 'react';
import { ShieldCheck, Clock, Award } from 'lucide-react';

export default function Hero() {
  const [formData, setFormData] = useState({ name: '', phone: '', zip: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submit:', formData);
  };

  return (
    <section className="relative bg-brand-light pt-12 pb-24 overflow-hidden border-b border-gray-200">
      
      {/* Background with Hexagon Pattern */}
      <div className="absolute inset-0 z-0 bg-pattern-hex opacity-50"></div>
      
      {/* A nice roofing background image on the left side container */}
      <div className="absolute top-0 right-0 w-1/2 h-full z-0 hidden lg:block overflow-hidden rounded-bl-[40px]">
        <img 
          src="/roofing-bg.png" 
          alt="Roofing background" 
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-brand-navy/20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center lg:flex-row lg:items-start pt-8 lg:pt-16">
        
        {/* Left Side: Copy */}
        <div className="w-full lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0 lg:pr-16 xl:pr-24">
          
          <div className="inline-flex items-center gap-2 bg-brand-yellow/20 text-brand-navy px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wide mb-6 backdrop-blur-sm border border-brand-yellow/30">
            <Award size={16} className="text-brand-yellow" />
            #1 Rated in Marina & Surrounding Areas
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-brand-navy leading-tight mb-6">
            Roofing Done Right.
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium">
            Expert roof replacement, repair, and inspection. We bring quality craftsmanship and buzz-worthy service to every project.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-6 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                <ShieldCheck className="text-brand-yellow" size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-brand-navy text-sm">Fully Licensed</p>
                <p className="text-xs text-gray-500">&amp; Insured Team</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                <Clock className="text-brand-yellow" size={24} />
              </div>
              <div className="text-left">
                <p className="font-bold text-brand-navy text-sm">Fast Turnaround</p>
                <p className="text-xs text-gray-500">On-time Completion</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Lead Capture Form */}
        <div className="w-full lg:w-2/5 max-w-md mx-auto lg:mr-0 z-20">
          <div className="bg-brand-navy rounded-[20px] p-8 shadow-soft border-t-4 border-brand-yellow">
            <h3 className="text-2xl text-white text-center mb-2">Get a Free Estimate</h3>
            <p className="text-center text-white/80 text-sm mb-6 font-medium">
              Fill out the form and our hive will be in touch!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  required
                  className="input-field"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  required
                  className="input-field"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <input 
                  type="text" 
                  placeholder="Zip Code" 
                  required
                  className="input-field"
                  value={formData.zip}
                  onChange={e => setFormData({...formData, zip: e.target.value})}
                />
              </div>
              <button type="submit" className="btn-primary w-full mt-2 text-lg">
                Get My Estimate
              </button>
              <p className="text-xs text-white/60 text-center mt-4">
                By submitting, you agree to receive communications from Marina Roofing.
              </p>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
