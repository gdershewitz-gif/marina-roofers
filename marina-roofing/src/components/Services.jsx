import { Home, PenTool, Search } from 'lucide-react';

const serviceList = [
  {
    title: "Roof Replacement",
    description: "Complete tear-off and replacement using premium, weather-resistant materials designed to last.",
    icon: Home
  },
  {
    title: "Roof Repair",
    description: "Fast, reliable fixes for leaks, storm damage, and missing shingles to protect your home.",
    icon: PenTool
  },
  {
    title: "Maintenance & Inspection",
    description: "Comprehensive health checks for your roof to catch small issues before they become big bills.",
    icon: Search
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-yellow uppercase mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl text-brand-navy mb-6">Comprehensive Roofing Services.</h3>
          <p className="text-gray-600 text-lg">
            Whether you need a full replacement or a simple repair, Marina Roofing delivers top-tier craftsmanship and dependable protection for your property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {serviceList.map((service, index) => (
            <div key={index} className="bg-brand-light rounded-xl p-8 border border-gray-100 hover:shadow-soft transition-shadow duration-300 group">
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-brand-yellow transition-colors duration-300">
                <service.icon size={28} className="text-brand-navy" />
              </div>
              <h4 className="text-2xl mb-3">{service.title}</h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <a href="#contact" className="text-brand-navy font-bold hover:text-brand-yellow transition-colors inline-flex items-center gap-1 group-hover:underline">
                Learn More &rarr;
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
