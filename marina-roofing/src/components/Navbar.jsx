import { Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-navy shadow-md">
      {/* Top Bar (Optional small bar for phone number, typical for roofing) */}
      <div className="bg-brand-navy border-b border-white/10 hidden md:flex justify-end px-6 py-2">
        <a href="tel:+18005550199" className="text-white/90 text-sm font-semibold flex items-center gap-2 hover:text-brand-yellow transition-colors">
          <Phone size={14} className="text-brand-yellow" />
          (800) 555-0199
        </a>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="font-heading font-black text-2xl text-white tracking-widest uppercase">
              Marina <span className="text-brand-yellow">Roofing</span>
            </span>
          </div>
          
          {/* Center Links */}
          <nav className="hidden md:flex space-x-8">
            {['Services', 'About Us', 'Service Areas', 'Reviews'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase().replace(' ', '-')}`} 
                className="text-white font-medium hover:text-brand-yellow transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
          
          {/* CTA */}
          <div className="flex items-center">
            <button className="btn-primary">
              Get Free Estimate
            </button>
          </div>
          
        </div>
      </div>
    </header>
  );
}
