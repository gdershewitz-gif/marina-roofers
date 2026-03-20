import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    location: "Marina Del Rey",
    body: "Absolutely thrilled with our new roof. The team was professional, cleaned up perfectly, and finished ahead of schedule. Highly recommended!"
  },
  {
    name: "Mark T.",
    location: "Venice",
    body: "Marina Roofing caught a leak that two other companies missed. Their inspection process is incredibly thorough. Fantastic service."
  },
  {
    name: "The Peterson Family",
    location: "Santa Monica",
    body: "From the initial quote to the final walkthrough, the communication was top-notch. It's clear they care about their craft and their customers."
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-brand-navy relative overflow-hidden">
      {/* Decorative background overlay */}
      <div className="absolute inset-0 z-0 bg-pattern-hex opacity-5"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-yellow uppercase mb-3">Trusted by Locals</h2>
          <h3 className="text-3xl md:text-5xl text-white mb-6">What Our Customers Say.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <div key={i} className="bg-white rounded-xl p-8 shadow-soft">
              <div className="flex items-center gap-1 mb-6 text-brand-yellow">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} fill="currentColor" size={20} />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 text-lg">"{test.body}"</p>
              <div>
                <p className="font-heading font-bold text-brand-navy">{test.name}</p>
                <p className="text-sm text-gray-500">{test.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="btn-primary">
            Get Your Free Estimate Today
          </button>
        </div>
      </div>
    </section>
  );
}
