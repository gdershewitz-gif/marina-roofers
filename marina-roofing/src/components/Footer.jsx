export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-gray-800 pb-12">
          
          <div className="md:col-span-2">
            <span className="font-heading font-black text-2xl text-white tracking-widest uppercase mb-6 block">
              Marina <span className="text-brand-yellow">Roofing</span>
            </span>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              Providing top-quality roofing solutions for residential and commercial properties. Licensed, bonded, and fully insured.
            </p>
            <p className="font-bold text-xl text-brand-yellow">
              (800) 555-0199
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#reviews" className="text-gray-400 hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Service Areas</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Marina Del Rey</li>
              <li className="text-gray-400">Venice Beach</li>
              <li className="text-gray-400">Santa Monica</li>
              <li className="text-gray-400">Culver City</li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Marina Roofing. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
