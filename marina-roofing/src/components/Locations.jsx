import { MapPin } from 'lucide-react';

const locations = [
  "Alhambra", "Beverly Hills", "Calabasas", "Canoga Park", 
  "Chino", "Compton", "El Segundo", "Encino", "Inglewood", 
  "Northridge", "Oxnard", "Pacific Palisades", "Pasadena", 
  "Redondo Beach", "Santa Clarita", "Sherman Oaks", 
  "Simi Valley", "Sylmar", "Tarzana", "West Hills"
];

export default function Locations() {
  return (
    <section id="service-areas" className="py-24 bg-brand-light relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-yellow uppercase mb-3 text-center">Our Service Areas</h2>
          <h3 className="text-3xl md:text-5xl text-brand-navy mb-6">Proudly Serving Local Communities.</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We bring expert roofing solutions to homes and businesses across the greater Los Angeles area.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-6 gap-x-4">
          {locations.map((city, idx) => (
            <div key={idx} className="flex items-center gap-2 group">
              <MapPin size={16} className="text-brand-yellow group-hover:-translate-y-1 transition-transform" />
              <span className="font-medium text-brand-navy">{city}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
