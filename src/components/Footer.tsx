import { Facebook, Instagram, Linkedin, Youtube, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#111827] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Sarah Mitchell</h3>
            <p className="text-white/70 mb-6 leading-relaxed">
              Your trusted Austin real estate partner with 15+ years of experience delivering exceptional results.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#0AA3A3] hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#0AA3A3] hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#0AA3A3] hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-[#0AA3A3] hover:scale-110">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Featured Listings</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Neighborhood Guides</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Home Valuation</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Buyer Resources</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Seller Resources</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Neighborhoods</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Westlake Hills</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Barton Creek</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Tarrytown</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">Mueller District</a></li>
              <li><a href="#" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">View All Areas</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0AA3A3] flex-shrink-0 mt-1" />
                <span className="text-white/70">
                  1234 Congress Avenue<br />
                  Austin, TX 78701
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0AA3A3] flex-shrink-0 mt-1" />
                <a href="tel:5125550100" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">
                  (512) 555-0100
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0AA3A3] flex-shrink-0 mt-1" />
                <a href="mailto:sarah@austinrealty.com" className="text-white/70 hover:text-[#0AA3A3] transition-colors duration-300">
                  sarah@austinrealty.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-white/60 text-sm text-center md:text-left">
              <p className="mb-2">
                © 2025 Sarah Mitchell Real Estate. All rights reserved.
              </p>
              <p className="text-xs">
                License #: TX-1234567 | Broker: Austin Premier Realty | Equal Housing Opportunity
              </p>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-[#0AA3A3] transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-[#0AA3A3] transition-colors duration-300">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-[#0AA3A3] transition-colors duration-300">Accessibility</a>
            </div>
          </div>

          <div className="mt-6 p-4 bg-white/5 rounded-lg">
            <p className="text-white/50 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> The information contained in this website is for general information purposes only. All property information is deemed reliable but not guaranteed and should be independently verified. The MLS data is provided exclusively for consumers' personal, non-commercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
