import { Search, MapPin, Bed, Bath, DollarSign } from 'lucide-react';

export function SearchBar() {
  return (
    <section className="sticky top-0 z-40 bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="City or ZIP"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="relative">
              <Bed className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all appearance-none bg-white">
                <option>Beds: Any</option>
                <option>1+</option>
                <option>2+</option>
                <option>3+</option>
                <option>4+</option>
              </select>
            </div>

            <div className="relative">
              <Bath className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all appearance-none bg-white">
                <option>Baths: Any</option>
                <option>1+</option>
                <option>2+</option>
                <option>3+</option>
              </select>
            </div>

            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all appearance-none bg-white">
                <option>Max Price</option>
                <option>$300K</option>
                <option>$500K</option>
                <option>$750K</option>
                <option>$1M+</option>
              </select>
            </div>
          </div>

          <button className="flex items-center justify-center gap-2 px-8 py-3 bg-[#0B2545] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#0e3159] hover:shadow-lg hover:-translate-y-0.5">
            <Search className="w-5 h-5" />
            <span>Search</span>
          </button>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-3 font-medium">Quick Consultation</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Your Name"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all text-sm"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all text-sm"
            />
            <input
              type="text"
              placeholder="Preferred Move Date"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all text-sm"
            />
            <button className="px-6 py-2 bg-[#0AA3A3] text-white font-medium rounded-lg transition-all duration-300 hover:bg-[#098f8f] hover:shadow-md text-sm whitespace-nowrap">
              Request Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
